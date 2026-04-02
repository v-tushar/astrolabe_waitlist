{
  "brand": {
    "name": "Astrolabe",
    "attributes": [
      "premium",
      "cinematic",
      "quietly futuristic",
      "trustworthy",
      "Apple-inspired restraint",
      "global / travel metaphor",
      "glass depth + floating layers"
    ],
    "tone": {
      "voice": "confident, calm, precise",
      "writing_rules": [
        "Short sentences. No hypey AI buzzwords.",
        "Use relocation language: routes, documents, timelines, checkpoints, arrivals.",
        "Avoid: robots/brains/neon cyberpunk/circuit grids."
      ]
    }
  },

  "typography": {
    "google_fonts": {
      "heading": {
        "family": "Instrument Serif",
        "weights": ["400"],
        "styles": ["normal", "italic"],
        "usage": "All H1/H2/H3. Use italic selectively for 1–3 words per headline (e.g., 'Move with *clarity*')."
      },
      "body": {
        "family": "Barlow",
        "weights": ["400", "500", "600"],
        "usage": "Body, UI labels, buttons, nav, form helper text."
      }
    },
    "tailwind_text_hierarchy": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em]",
      "h2": "text-base md:text-lg text-white/80",
      "h3": "text-xl sm:text-2xl tracking-[-0.01em]",
      "body": "text-sm sm:text-base text-white/72 leading-relaxed",
      "small": "text-xs text-white/55"
    },
    "type_details": {
      "heading_letter_spacing": "-0.02em",
      "body_letter_spacing": "0.01em",
      "max_line_length": "65ch",
      "numerals": "Use tabular-nums for stats counters (Tailwind: tabular-nums)."
    }
  },

  "color_system": {
    "notes": [
      "Pure/near-black background across the entire page.",
      "Accents are muted blue + soft teal + subtle silver. No gold/amber.",
      "Gradients are decorative only and must not exceed 20% viewport."
    ],
    "tokens_css_variables": {
      "where": "/app/frontend/src/index.css (override :root and .dark)",
      "variables": {
        "--bg": "0 0% 0%",
        "--bg-elev-1": "0 0% 4%",
        "--bg-elev-2": "0 0% 7%",
        "--fg": "0 0% 98%",
        "--fg-muted": "0 0% 78%",
        "--fg-subtle": "0 0% 62%",

        "--card": "0 0% 6%",
        "--card-foreground": "0 0% 98%",

        "--border": "0 0% 100% / 0.10",
        "--border-strong": "0 0% 100% / 0.16",

        "--accent-blue": "210 92% 62%",
        "--accent-teal": "174 62% 46%",
        "--accent-silver": "210 10% 78%",

        "--ring": "174 62% 46%",
        "--destructive": "0 72% 52%",

        "--shadow-ambient": "0 0% 0% / 0.55",
        "--shadow-soft": "0 0% 0% / 0.35",

        "--radius-sm": "12px",
        "--radius-md": "18px",
        "--radius-lg": "26px"
      }
    },
    "tailwind_usage_examples": {
      "page_bg": "bg-black",
      "section_dividers": "border-t border-white/10",
      "muted_text": "text-white/70",
      "accent_text": "text-[hsl(var(--accent-teal))]",
      "focus_ring": "focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-teal))] focus-visible:ring-offset-0"
    },
    "allowed_gradients": {
      "rule": "Decorative overlays only; never on text-heavy areas; never on small UI elements; never exceed 20% viewport.",
      "recipes": [
        {
          "name": "polar-route",
          "css": "radial-gradient(60% 60% at 20% 10%, rgba(64, 156, 255, 0.18) 0%, rgba(0,0,0,0) 60%), radial-gradient(50% 50% at 80% 30%, rgba(45, 196, 170, 0.14) 0%, rgba(0,0,0,0) 55%)"
        },
        {
          "name": "horizon-sheen",
          "css": "linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.00) 35%, rgba(45,196,170,0.08) 70%, rgba(0,0,0,0) 100%)"
        }
      ]
    }
  },

  "layout_grid": {
    "container": "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8",
    "section_spacing": "py-16 sm:py-20 lg:py-24",
    "stacking": {
      "mobile": "Single column; hero visual below headline; forms stacked.",
      "desktop": "Two-column hero; split audience as two equal glass panels; features 3x2 grid."
    },
    "composition_rules": [
      "Use Z-pattern in hero: brand -> headline -> primary CTA -> stats.",
      "Use bento-like cards with varied heights only in Features + Visual Storytelling sections.",
      "Keep reading flow left-aligned; avoid centered paragraphs longer than 2 lines."
    ]
  },

  "components": {
    "component_path": {
      "shadcn": {
        "button": "/app/frontend/src/components/ui/button.jsx",
        "card": "/app/frontend/src/components/ui/card.jsx",
        "input": "/app/frontend/src/components/ui/input.jsx",
        "textarea": "/app/frontend/src/components/ui/textarea.jsx",
        "label": "/app/frontend/src/components/ui/label.jsx",
        "accordion": "/app/frontend/src/components/ui/accordion.jsx",
        "sheet": "/app/frontend/src/components/ui/sheet.jsx",
        "separator": "/app/frontend/src/components/ui/separator.jsx",
        "badge": "/app/frontend/src/components/ui/badge.jsx",
        "sonner": "/app/frontend/src/components/ui/sonner.jsx"
      },
      "custom_css_classes": {
        "glass_nav": ".glass-nav",
        "liquid_glass": ".liquid-glass",
        "glass_card": ".glass-card",
        "glass_button": ".glass-button"
      }
    },

    "global_css_scaffolds": {
      "where": "/app/frontend/src/App.css (replace CRA defaults)",
      "css": {
        ".glass-nav": "background: rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.10); backdrop-filter: blur(14px) saturate(140%); -webkit-backdrop-filter: blur(14px) saturate(140%); box-shadow: 0 10px 30px rgba(0,0,0,0.45);",
        ".glass-card": "background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); backdrop-filter: blur(16px) saturate(140%); -webkit-backdrop-filter: blur(16px) saturate(140%); border-radius: var(--radius-lg); box-shadow: 0 18px 60px rgba(0,0,0,0.55);",
        ".liquid-glass": "position: relative; overflow: hidden;",
        ".liquid-glass::before": "content: ''; position: absolute; inset: 0; background: radial-gradient(120% 80% at 20% 10%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.00) 55%), radial-gradient(80% 60% at 80% 30%, rgba(45,196,170,0.10) 0%, rgba(0,0,0,0) 60%); opacity: 0.9; pointer-events: none;",
        ".liquid-glass::after": "content: ''; position: absolute; inset: -2px; background: linear-gradient(120deg, rgba(255,255,255,0.18), rgba(255,255,255,0.02), rgba(64,156,255,0.10)); opacity: 0.35; filter: blur(18px); transform: translate3d(0,0,0); pointer-events: none;",
        ".glass-button": "background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); backdrop-filter: blur(10px) saturate(140%); -webkit-backdrop-filter: blur(10px) saturate(140%); box-shadow: 0 10px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.10);",
        ".glass-button:hover": "background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.20);",
        ".glass-button:active": "transform: translateY(1px);",
        ".focus-ring": "outline: none; box-shadow: 0 0 0 2px rgba(45,196,170,0.55);"
      },
      "tailwind_pairing": {
        "card_wrapper": "glass-card liquid-glass",
        "button_primary": "glass-button rounded-xl px-5 py-3 text-white/90 hover:text-white transition-colors",
        "button_secondary": "rounded-xl px-5 py-3 border border-white/15 text-white/80 hover:text-white hover:border-white/25 transition-colors"
      }
    },

    "navbar": {
      "structure": [
        "Fixed top glass bar",
        "Left: wordmark",
        "Center (desktop): section links with smooth scroll",
        "Right: primary CTA (Join waitlist)",
        "Mobile: hamburger opens shadcn Sheet with links + CTAs"
      ],
      "shadcn": ["sheet", "button"],
      "micro_interactions": [
        "On scroll > 12px: increase blur + add subtle border glow (toggle class).",
        "Active section link: underline via pseudo-element + teal dot."
      ],
      "data_testids": {
        "nav": "navbar",
        "mobile_menu_button": "navbar-mobile-menu-button",
        "primary_cta": "navbar-primary-cta-button",
        "link_prefix": "navbar-link-"
      }
    },

    "hero": {
      "composition": {
        "left": [
          "H1 with Instrument Serif; italicize 1–2 words",
          "Word-by-word reveal animation (CSS + IntersectionObserver)",
          "Subheading (H2) max text-lg",
          "Primary + secondary CTA",
          "Stats row (3 items) with count-up"
        ],
        "right": [
          "CSS globe (radial sphere + subtle latitude/longitude lines)",
          "Particle field behind globe (CSS-only dots + drift keyframes)",
          "Route arcs (SVG paths) with stroke-dashoffset animation"
        ]
      },
      "css_only_effects": {
        "particles": {
          "implementation": "Create a .particle-field div with 30–60 absolutely positioned spans; animate translateY + opacity with staggered delays.",
          "keyframes": "@keyframes drift { 0%{ transform: translate3d(0,12px,0); opacity: .15 } 50%{ opacity: .35 } 100%{ transform: translate3d(0,-18px,0); opacity: .10 } }"
        },
        "globe": {
          "implementation": "Use a div with border-radius: 9999px; background: radial-gradient for shading; overlay pseudo-elements for grid lines; slow rotate via keyframes.",
          "keyframes": "@keyframes globeSpin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }"
        },
        "word_animation": {
          "implementation": "Split headline into spans; apply opacity/translateY with stagger using CSS variable --i; add class when in view.",
          "keyframes": "@keyframes wordIn { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: translateY(0) } }"
        }
      },
      "stats": {
        "style": "Inline glass chips with subtle separators; use tabular-nums.",
        "data_testids": {
          "stats": "hero-stats",
          "stat_prefix": "hero-stat-"
        }
      }
    },

    "pain_points": {
      "layout": "3-up on desktop, stacked on mobile",
      "card_style": "glass-card with icon + title + 2-line description",
      "icons": "lucide-react: FileText, MapPin, ShieldCheck, Clock",
      "hover": "Lift 2px + border brighten (transition-colors, transition-shadow only)"
    },

    "how_it_works": {
      "layout": "4-step horizontal on desktop; vertical timeline on mobile",
      "visual": "Use thin route line with nodes; nodes glow teal on active/in-view",
      "implementation": "IntersectionObserver toggles data-state='active' per step"
    },

    "dual_audience_split": {
      "layout": "Two glass panels side-by-side (desktop), stacked (mobile)",
      "cta": "Each panel has its own CTA button that scrolls to the relevant form",
      "data_testids": {
        "relocators_panel": "audience-relocators-panel",
        "providers_panel": "audience-providers-panel",
        "relocators_cta": "audience-relocators-cta-button",
        "providers_cta": "audience-providers-cta-button"
      }
    },

    "features_grid": {
      "layout": "3x2 grid desktop; 2x3 tablet; 1x6 mobile",
      "card_variation": "Alternate subtle top highlight band (pseudo-element) on every 2nd card",
      "badges": "Use shadcn Badge for 'New'/'Coming soon' where needed"
    },

    "visual_storytelling": {
      "layout": "Parallax-ish stacked cards (CSS translateY based on scroll via JS) but respect reduced motion",
      "cards": [
        "Document checkpoint",
        "Route planning",
        "Arrival setup"
      ],
      "implementation": {
        "js": "Use window scroll listener + requestAnimationFrame to set CSS variable --parallax on container; apply transform: translateY(calc(var(--parallax) * 1px)) on decorative layers only.",
        "reduced_motion": "If prefers-reduced-motion: reduce, disable transforms and animations."
      }
    },

    "forms": {
      "endpoints": {
        "relocator": "POST /api/waitlist/relocator",
        "provider": "POST /api/waitlist/provider"
      },
      "shadcn": ["card", "input", "textarea", "label", "button", "sonner"],
      "field_style": "Inputs are glassy with inner shadow; labels in white/70; helper text white/55",
      "validation": "Client-side required fields + email format; show inline error text + toast",
      "data_testids": {
        "relocator_form": "relocator-waitlist-form",
        "provider_form": "provider-waitlist-form",
        "relocator_submit": "relocator-waitlist-submit-button",
        "provider_submit": "provider-waitlist-submit-button",
        "field_prefix": "form-field-"
      }
    },

    "faq": {
      "shadcn": ["accordion"],
      "style": "Accordion items are glass-card; triggers have hover sheen; content text white/70",
      "data_testids": {
        "faq": "faq",
        "faq_item_prefix": "faq-item-"
      }
    },

    "footer": {
      "style": "Minimal; thin divider; small text; 2 columns on desktop",
      "links": "Use subtle underline on hover; no gradients"
    }
  },

  "motion": {
    "principles": [
      "Cinematic = slow, deliberate. Prefer 600–1200ms durations.",
      "Animate opacity + translateY; avoid constant bouncing.",
      "No 'transition: all'. Only transition colors/shadows/opacity."
    ],
    "durations": {
      "fast": "150ms",
      "base": "240ms",
      "slow": "700ms",
      "cinematic": "1100ms"
    },
    "easings": {
      "standard": "cubic-bezier(0.2, 0.8, 0.2, 1)",
      "out": "cubic-bezier(0.16, 1, 0.3, 1)"
    },
    "reduced_motion": {
      "css": "@media (prefers-reduced-motion: reduce) { * { animation-duration: 1ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; } }",
      "js": "Gate IntersectionObserver animations behind matchMedia('(prefers-reduced-motion: reduce)').matches"
    }
  },

  "accessibility": {
    "rules": [
      "Maintain contrast: body text at least white/70 on black; avoid low-opacity text on glass.",
      "All focusable elements must have visible focus ring (teal).",
      "Hit targets >= 44px height for mobile nav + CTAs.",
      "Forms: label every input; provide aria-invalid + aria-describedby for errors."
    ]
  },

  "image_urls": {
    "hero_background_optional": [
      {
        "url": "https://images.pexels.com/photos/6220555/pexels-photo-6220555.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "description": "Dark classic globe photo. Use as very subtle (opacity 0.08–0.12) background layer behind CSS globe or in storytelling section only.",
        "category": "hero / storytelling"
      },
      {
        "url": "https://images.pexels.com/photos/6220536/pexels-photo-6220536.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "description": "Antique globe on black. Use for provider section header background (opacity 0.08) or FAQ header strip.",
        "category": "provider form / FAQ"
      }
    ]
  },

  "libraries_and_implementation_notes": {
    "no_new_packages": true,
    "allowed": ["lucide-react", "shadcn/ui", "tailwind"],
    "js_scaffolds": {
      "smooth_scroll": "Use document.querySelector(target).scrollIntoView({ behavior: 'smooth', block: 'start' }) for nav links.",
      "active_section_spy": "Use IntersectionObserver on section refs to set active nav state.",
      "count_up": "Use requestAnimationFrame to animate numbers when stats enter viewport; store start timestamp; clamp to duration 900ms.",
      "word_by_word": "Split string into array; render spans with style={{ '--i': idx }}; add .is-inview class when hero enters viewport."
    }
  },

  "instructions_to_main_agent": [
    "Replace CRA default App.css styles; do NOT center the app container.",
    "Override Tailwind/shadcn tokens in index.css to enforce pure black theme and teal/blue accents.",
    "Implement 11 sections as anchors with ids for smooth scroll.",
    "Use shadcn Sheet for mobile nav; Accordion for FAQ; Card/Input/Textarea/Button for forms.",
    "All interactive elements and key info must include data-testid in kebab-case.",
    "Animations must be CSS-only + vanilla JS IntersectionObserver; respect prefers-reduced-motion.",
    "Gradients: decorative overlays only; never exceed 20% viewport; never on small elements; never on reading areas.",
    "Avoid purple/pink gradients and avoid neon cyberpunk visuals."
  ],

  "general_ui_ux_design_guidelines": [
    "- You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms",
    "- You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text",
    "- NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json",
    " **GRADIENT RESTRICTION RULE**",
    "NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc",
    "NEVER use dark gradients for logo, testimonial, footer etc",
    "NEVER let gradients cover more than 20% of the viewport.",
    "NEVER apply gradients to text-heavy content or reading areas.",
    "NEVER use gradients on small UI elements (<100px width).",
    "NEVER stack multiple gradient layers in the same viewport.",
    "\n**ENFORCEMENT RULE:**",
    "    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors",
    "\n**How and where to use:**",
    "   • Section backgrounds (not content backgrounds)",
    "   • Hero section header content. Eg: dark to light to dark color",
    "   • Decorative overlays and accent elements only",
    "   • Hero section with 2-3 mild color",
    "   • Gradients creation can be done for any angle say horizontal, vertical or diagonal",
    "\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**",
    "\n\n</Font Guidelines>",
    "\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. ",
    "   ",
    "- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.",
    "\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.",
    "   ",
    "- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly",
    "    Eg: - if it implies playful/energetic, choose a colorful scheme",
    "           - if it implies monochrome/minimal, choose a black–white/neutral scheme",
    "\n**Component Reuse:**",
    "\t- Prioritize using pre-existing components from src/components/ui when applicable",
    "\t- Create new components that match the style and conventions of existing components when needed",
    "\t- Examine existing components to understand the project's component patterns before creating new ones",
    "\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component",
    "\n**Best Practices:**",
    "\t- Use Shadcn/UI as the primary component library for consistency and accessibility",
    "\t- Import path: ./components/[component-name]",
    "\n**Export Conventions:**",
    "\t- Components MUST use named exports (export const ComponentName = ...)",
    "\t- Pages MUST use default exports (export default function PageName() {...})",
    "\n**Toasts:**",
    "  - Use `sonner` for toasts\"",
    "  - Sonner component are located in `/app/src/components/ui/sonner.tsx`",
    "\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals."
  ]
}
