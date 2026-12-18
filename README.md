# Free School Forms Kit

A free printable kit for managing school forms and paperwork — permission slips, lunch applications, enrollment checklists, IEPs/504s, and teacher communication templates. All truly free, printable designs with step-by-step guides and organization systems.

Credit: This project is published by **Asdale Dynamics, LLC**, an Indiana-based small business focused on beginner-friendly AI education, practical tools, and accessible life-admin helpers. Learn more at dylanasdale.github.io.

## What's Inside

| Form Type | Description | File |
|-----------|-------------|------|
| Permission Slips | Field trip and activity permission templates with emergency contact fields | `forms/permission-slips.md` |
| Lunch Applications | Free and reduced-price lunch application guide and worksheet | `forms/lunch-application.md` |
| Enrollment Checklists | New student enrollment document checklist and tracking sheet | `forms/enrollment-checklist.md` |
| IEPs / 504 Plans | Individualized Education Program and 504 plan meeting preparation guide | `forms/iep-504-guide.md` |
| Teacher Communication | Parent-teacher email templates, conference notes, and contact log | `forms/teacher-communication.md` |

## Guides

| Guide | Description | File |
|-------|-------------|------|
| Getting Started | Organizing your school forms system from scratch | `guides/getting-started.md` |
| Deadline Tracker | Never miss a form deadline again | `guides/deadline-tracker.md` |
| Decoding School Jargon | Plain-English guide to common school terms and acronyms | `guides/school-jargon.md` |

## Usage

### View the HTML hub

Open the main hub in your browser:

```bash
open index.html
```

Or on Linux:

```bash
xdg-open index.html
```

### Print any form

Each form page includes a print-friendly layout. From your browser, press `Ctrl+P` (Windows/Linux) or `Cmd+P` (Mac) and select "Print" or "Save as PDF."

### Read the Markdown files

Open any form or guide in your preferred Markdown reader:

```bash
cat forms/permission-slips.md
```

### Run the automated tests

```bash
npm test
```

This checks that all internal links resolve and that guide documents meet the minimum word count.

### Initialize a new school forms folder for your family

Copy the kit to your own documents folder:

```bash
cp -r . ~/Documents/school-forms-kit
```

Then edit the forms with your family's specific information.

## License

This project is licensed under the MIT License. See `LICENSE` for details.

Copyright (c) 2026 Asdale Dynamics, LLC.