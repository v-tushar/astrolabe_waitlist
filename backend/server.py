from contextlib import asynccontextmanager
from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import DuplicateKeyError
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import re

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await db.waitlist_relocators.create_index("email", unique=True)
    await db.waitlist_providers.create_index("email", unique=True)
    logger.info("Unique email indexes ensured for waitlist collections")
    yield
    # Shutdown
    client.close()


# Create the main app
app = FastAPI(lifespan=lifespan)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ─── Models ───────────────────────────────────────────────────────

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Waitlist Relocator
class WaitlistRelocatorCreate(BaseModel):
    full_name: str
    email: str
    moving_from: str
    moving_to: str
    timeline: str
    biggest_challenge: Optional[str] = None

class WaitlistRelocatorResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    full_name: str
    email: str
    moving_from: str
    moving_to: str
    timeline: str
    biggest_challenge: Optional[str] = None
    source: str
    created_at: str


# Waitlist Provider
class WaitlistProviderCreate(BaseModel):
    full_name: str
    company: str
    service_type: str
    countries_covered: str
    email: str
    phone: Optional[str] = None
    message: Optional[str] = None

class WaitlistProviderResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    full_name: str
    company: str
    service_type: str
    countries_covered: str
    email: str
    phone: Optional[str] = None
    message: Optional[str] = None
    source: str
    created_at: str


# ─── Helper ───────────────────────────────────────────────────────

def validate_email_format(email: str) -> bool:
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))

VALID_TIMELINES = ["ASAP", "3-6 months", "6-12 months", "1+ year"]
VALID_SERVICE_TYPES = [
    "Immigration Lawyer",
    "Paralegal",
    "Real Estate Agent",
    "Relocation Consultant",
    "Tax Advisor",
    "Other",
]


# ─── Existing Routes ─────────────────────────────────────────────

@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


# ─── Waitlist Routes ──────────────────────────────────────────────

@api_router.post("/waitlist/relocator")
async def create_waitlist_relocator(input: WaitlistRelocatorCreate):
    # Validate required fields are non-empty
    if not input.full_name.strip():
        raise HTTPException(status_code=400, detail="full_name is required")
    if not input.email.strip():
        raise HTTPException(status_code=400, detail="email is required")
    if not validate_email_format(input.email.strip()):
        raise HTTPException(status_code=400, detail="Invalid email format")
    if not input.moving_from.strip():
        raise HTTPException(status_code=400, detail="moving_from is required")
    if not input.moving_to.strip():
        raise HTTPException(status_code=400, detail="moving_to is required")
    if not input.timeline.strip():
        raise HTTPException(status_code=400, detail="timeline is required")
    if input.timeline not in VALID_TIMELINES:
        raise HTTPException(status_code=400, detail=f"timeline must be one of: {', '.join(VALID_TIMELINES)}")

    # Duplicate email check
    existing = await db.waitlist_relocators.find_one({"email": input.email.strip().lower()})
    if existing:
        return {"ok": True, "message": "You're already on the waitlist! We'll notify you when we launch."}

    doc = {
        "id": str(uuid.uuid4()),
        "full_name": input.full_name.strip(),
        "email": input.email.strip().lower(),
        "moving_from": input.moving_from.strip(),
        "moving_to": input.moving_to.strip(),
        "timeline": input.timeline.strip(),
        "biggest_challenge": input.biggest_challenge.strip() if input.biggest_challenge else None,
        "source": "landing_page",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    try:
        await db.waitlist_relocators.insert_one(doc)
    except DuplicateKeyError:
        return {"ok": True, "message": "You're already on the waitlist! We'll be in touch soon."}
    except Exception as e:
        logger.error(f"Failed to insert relocator: {e}")
        raise HTTPException(status_code=500, detail="Something went wrong. Please try again.")

    return {"ok": True, "message": "You're on the list! We'll notify you when we launch."}


@api_router.post("/waitlist/provider")
async def create_waitlist_provider(input: WaitlistProviderCreate):
    # Validate required fields are non-empty
    if not input.full_name.strip():
        raise HTTPException(status_code=400, detail="full_name is required")
    if not input.company.strip():
        raise HTTPException(status_code=400, detail="company is required")
    if not input.service_type.strip():
        raise HTTPException(status_code=400, detail="service_type is required")
    if input.service_type not in VALID_SERVICE_TYPES:
        raise HTTPException(status_code=400, detail=f"service_type must be one of: {', '.join(VALID_SERVICE_TYPES)}")
    if not input.countries_covered.strip():
        raise HTTPException(status_code=400, detail="countries_covered is required")
    if not input.email.strip():
        raise HTTPException(status_code=400, detail="email is required")
    if not validate_email_format(input.email.strip()):
        raise HTTPException(status_code=400, detail="Invalid email format")

    # Duplicate email check
    existing = await db.waitlist_providers.find_one({"email": input.email.strip().lower()})
    if existing:
        return {"ok": True, "message": "You've already applied! We'll be in touch within 48 hours."}

    doc = {
        "id": str(uuid.uuid4()),
        "full_name": input.full_name.strip(),
        "company": input.company.strip(),
        "service_type": input.service_type.strip(),
        "countries_covered": input.countries_covered.strip(),
        "email": input.email.strip().lower(),
        "phone": input.phone.strip() if input.phone else None,
        "message": input.message.strip() if input.message else None,
        "source": "landing_page",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    try:
        await db.waitlist_providers.insert_one(doc)
    except DuplicateKeyError:
        return {"ok": True, "message": "You've already applied! We'll be in touch within 48 hours."}
    except Exception as e:
        logger.error(f"Failed to insert provider: {e}")
        raise HTTPException(status_code=500, detail="Something went wrong. Please try again.")

    return {"ok": True, "message": "Application received! We'll be in touch within 48 hours."}


# ─── App Config ───────────────────────────────────────────────────

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', 'https://move-anywhere.preview.emergentagent.com').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
