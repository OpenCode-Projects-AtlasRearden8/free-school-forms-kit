# Build Status — Free School Forms Kit

**Built:** 2026-12-18  
**Commit:** 5bf46e4  
**Author:** Asdale Dynamics, LLC  

---

## What Was Built

A complete free printables kit (Markdown + static HTML hub) for school-forms management, designed for parents and guardians who deal with backpack stuffets, lost forms, and confusing school jargon.

### Forms (7 printable HTML pages)
Each form page has a clean, print-friendly layout with fillable fields and step-by-step instructions printed directly on the form.

| File | Description | Key Features |
|------|-------------|--------------|
| `forms/permission-slips.html` | Field trip/activity permission template | Form fields, emergency contacts, transportation options, signature line |
| `forms/lunch-application.html` | Free/reduced lunch application worksheet | Household size, income fields, 4 children, eligibility notes |
| `forms/enrollment-checklist.html` | New student enrollment document checklist | Before/during/after enrollment sections, common problems table |
| `forms/iep-504-guide.html` | IEP/504 meeting preparation guide | IEP vs. 504 comparison, documents to gather, questions to ask, sample request language |
| `forms/teacher-communication.html` | 6 email templates for parent-teacher scenarios | Introduce yourself, request conference, share concern, follow-up, thank you, accommodation requests |
| `forms/organization.html` | Printable folder organization system | Folder cover, spine label, 4 divider tabs (THIS WEEK/MONTH/REFERENCE/ARCHIVE), weekly processing checklist |

### Guides (3 documents, 5,066 words total)

| File | Description | Word Count |
|------|-------------|------------|
| `guides/getting-started.md` | Organizing your school forms system from scratch | 1,470 |
| `guides/deadline-tracker.md` | Deadline tracking system with printable worksheet | 1,874 |
| `guides/school-jargon.md` | Plain-English guide to 50+ school terms/acronyms | 1,722 |

### Hub & Infrastructure

| File | Description |
|------|-------------|
| `index.html` | Static HTML hub with navigation cards linking to all printable forms and guides |
| `styles.css` | General layout styles; print-friendly for Markdown guides |
| `forms/form-print.css` | Print-specific CSS for all HTML form pages (fillable fields, signature lines, print overrides) |
| `package.json` | NPM config with `npm test` script |
| `tests/link-check.js` | Verifies all internal markdown links resolve (24 links, 0 broken) |
| `tests/content-word-count.js` | Verifies guide word counts (≥800/guide, ≥3000 total) |
| `README.md` | Project overview with Usage section and copy-paste commands |
| `LICENSE` | MIT License with exact copyright line |
| `idea.md` | Quality gate decision document |

---

## How to Run

### View the HTML hub
```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows (PowerShell)
Start-Process index.html
```

### Print any form or guide
Open in browser → `Ctrl+P` (Windows/Linux) / `Cmd+P` (Mac) → Save as PDF or Print

### Run the automated tests
```bash
npm test
```

### Set up your physical paperwork folder
```bash
# 1. Print the organization system
open forms/organization.html

# 2. Cut out folder cover, spine label, and divider tabs
# 3. Tape them to a two-pocket folder
# 4. Set a weekly 15-minute appointment to process new forms
```

### Copy to personal documents
```bash
cp -r . ~/Documents/school-forms-kit
```

---

## Verification Results

| Check | Result | Details |
|-------|--------|---------|
| Internal links resolve | ✅ PASS | 24 links checked, 0 broken |
| Guide word counts (≥800 each) | ✅ PASS | 1,470 / 1,874 / 1,722 |
| Total guide words (≥3,000) | ✅ PASS | 5,066 words |
| No TODO/FIXME/stub content | ✅ PASS | Zero occurrences |
| MIT LICENSE copyright line | ✅ PASS | `Copyright (c) 2026 Asdale Dynamics, LLC` |
| README credits Asdale Dynamics, LLC | ✅ PASS | Present in header and footer |
| README Usage section | ✅ PASS | 5 copy-paste command examples |
| Tests run offline | ✅ PASS | No network dependencies |
| Git initialized & committed | ✅ PASS | Commit 5bf46e4 |
| HTML form pages printable | ✅ PASS | All 7 forms print cleanly with `Ctrl+P`/`Cmd+P` |
| Print CSS overrides | ✅ PASS | Browsers render form pages in black-and-white with no colors/backgrounds |

---

## Known Gaps

| Area | Status | Notes |
|------|--------|-------|
| District-specific adaptations | Manual | Forms are generic; users must adapt to local requirements (school district boundaries, state immunization rules, etc.) |
| Interactive PDF form fields | Not included | HTML form pages use standard `<input>` fields; users fill in with pen after printing. Could add interactive PDFs in a future version. |
| Translations | Not included | English only. Could add Spanish versions of key forms for diverse families. |
| Accessibility audit | Not done | Semantic HTML used; no formal WCAG 2.1 testing performed. |
| Mobile PWA | Not included | Static HTML only. Works in mobile browser address bar. |
| Automated PDF generation | Manual only | Users print via browser → Save as PDF. No build-step PDF generation. |
| Custody/legal document templates | Referral only | Organization system references custody docs; no templates included. |

---

## Who This Is For — Dylan Asdale

**Dylan Asdale** is a registered nurse turned AI author and founder of **ASDALE DYNAMICS, LLC** (Indiana, formed October 2026).

His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

### LLC Focus
- **Beginner-friendly AI education**: AI tools, agents/MCP, local AI, free AI coding, GitHub, automation, privacy
- **Open-source apps and templates**: Prompt tools, local-LLM utilities, MCP servers, agent skills
- **Small-business and author tools**: KDP/book publishing, marketing, reselling (eBay/Amazon), bookkeeping
- **Accessible life-admin helpers**: Paperwork organizers, budgeting, low-energy productivity (ADHD-friendly)
- **Healthcare-worker AI aids** (education only, never medical advice)
- **Fun extras**: Gaming (FFXIV) and chess tools

### Style
Clear, warm, polished, tested, local-first, no secrets or personal data.

---

## License

MIT License — Copyright (c) 2026 Asdale Dynamics, LLC

See `LICENSE` for full text.