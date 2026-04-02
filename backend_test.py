#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime

class AstrolabeAPITester:
    def __init__(self, base_url="https://move-anywhere.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.results = []

    def log_result(self, test_name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {test_name}")
        if details:
            print(f"    Details: {details}")

    def test_api_endpoint(self, method, endpoint, data=None, expected_status=200, test_name=""):
        """Test a single API endpoint"""
        url = f"{self.base_url}{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            else:
                self.log_result(test_name, False, f"Unsupported method: {method}")
                return False, {}

            success = response.status_code == expected_status
            
            if success:
                try:
                    response_data = response.json()
                    self.log_result(test_name, True, f"Status: {response.status_code}, Response: {json.dumps(response_data, indent=2)}")
                    return True, response_data
                except:
                    self.log_result(test_name, True, f"Status: {response.status_code}, Response: {response.text}")
                    return True, {}
            else:
                try:
                    error_data = response.json()
                    self.log_result(test_name, False, f"Expected {expected_status}, got {response.status_code}. Error: {json.dumps(error_data, indent=2)}")
                except:
                    self.log_result(test_name, False, f"Expected {expected_status}, got {response.status_code}. Response: {response.text}")
                return False, {}

        except requests.exceptions.RequestException as e:
            self.log_result(test_name, False, f"Request failed: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.test_api_endpoint(
            'GET', 
            '/api/', 
            expected_status=200,
            test_name="Root API endpoint"
        )

    def test_relocator_waitlist_valid(self):
        """Test relocator waitlist with valid data"""
        valid_data = {
            "full_name": "John Doe",
            "email": "john.doe@example.com",
            "moving_from": "New York, USA",
            "moving_to": "London, UK",
            "timeline": "3-6 months",
            "biggest_challenge": "Finding suitable housing"
        }
        
        return self.test_api_endpoint(
            'POST',
            '/api/waitlist/relocator',
            data=valid_data,
            expected_status=200,
            test_name="Relocator waitlist - valid data"
        )

    def test_relocator_waitlist_missing_required(self):
        """Test relocator waitlist with missing required fields"""
        invalid_data = {
            "full_name": "John Doe",
            "email": "john.doe@example.com",
            # missing moving_from, moving_to, timeline
        }
        
        return self.test_api_endpoint(
            'POST',
            '/api/waitlist/relocator',
            data=invalid_data,
            expected_status=400,
            test_name="Relocator waitlist - missing required fields"
        )

    def test_relocator_waitlist_invalid_email(self):
        """Test relocator waitlist with invalid email"""
        invalid_data = {
            "full_name": "John Doe",
            "email": "invalid-email",
            "moving_from": "New York, USA",
            "moving_to": "London, UK",
            "timeline": "3-6 months"
        }
        
        return self.test_api_endpoint(
            'POST',
            '/api/waitlist/relocator',
            data=invalid_data,
            expected_status=400,
            test_name="Relocator waitlist - invalid email"
        )

    def test_relocator_waitlist_invalid_timeline(self):
        """Test relocator waitlist with invalid timeline"""
        invalid_data = {
            "full_name": "John Doe",
            "email": "john.doe@example.com",
            "moving_from": "New York, USA",
            "moving_to": "London, UK",
            "timeline": "invalid-timeline"
        }
        
        return self.test_api_endpoint(
            'POST',
            '/api/waitlist/relocator',
            data=invalid_data,
            expected_status=400,
            test_name="Relocator waitlist - invalid timeline"
        )

    def test_provider_waitlist_valid(self):
        """Test provider waitlist with valid data"""
        valid_data = {
            "full_name": "Jane Smith",
            "company": "Smith Immigration Law",
            "service_type": "Immigration Lawyer",
            "countries_covered": "USA, Canada, UK",
            "email": "jane.smith@example.com",
            "phone": "+1-555-123-4567",
            "message": "Experienced immigration lawyer with 10+ years"
        }
        
        return self.test_api_endpoint(
            'POST',
            '/api/waitlist/provider',
            data=valid_data,
            expected_status=200,
            test_name="Provider waitlist - valid data"
        )

    def test_provider_waitlist_missing_required(self):
        """Test provider waitlist with missing required fields"""
        invalid_data = {
            "full_name": "Jane Smith",
            "email": "jane.smith@example.com",
            # missing company, service_type, countries_covered
        }
        
        return self.test_api_endpoint(
            'POST',
            '/api/waitlist/provider',
            data=invalid_data,
            expected_status=400,
            test_name="Provider waitlist - missing required fields"
        )

    def test_provider_waitlist_invalid_service_type(self):
        """Test provider waitlist with invalid service type"""
        invalid_data = {
            "full_name": "Jane Smith",
            "company": "Smith Immigration Law",
            "service_type": "Invalid Service Type",
            "countries_covered": "USA, Canada, UK",
            "email": "jane.smith@example.com"
        }
        
        return self.test_api_endpoint(
            'POST',
            '/api/waitlist/provider',
            data=invalid_data,
            expected_status=400,
            test_name="Provider waitlist - invalid service type"
        )

    def run_all_tests(self):
        """Run all backend API tests"""
        print("🚀 Starting Astrolabe Backend API Tests")
        print("=" * 50)
        
        # Test basic connectivity
        self.test_root_endpoint()
        
        # Test relocator waitlist endpoints
        print("\n📝 Testing Relocator Waitlist Endpoints:")
        self.test_relocator_waitlist_valid()
        self.test_relocator_waitlist_missing_required()
        self.test_relocator_waitlist_invalid_email()
        self.test_relocator_waitlist_invalid_timeline()
        
        # Test provider waitlist endpoints
        print("\n🏢 Testing Provider Waitlist Endpoints:")
        self.test_provider_waitlist_valid()
        self.test_provider_waitlist_missing_required()
        self.test_provider_waitlist_invalid_service_type()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return 1

def main():
    tester = AstrolabeAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())