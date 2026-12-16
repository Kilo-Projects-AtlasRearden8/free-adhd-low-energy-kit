# Freebies Kit: Low-Energy Task List

Printable, no-account productivity pages for low-energy days. Built for ADHD, chronic illness, and anyone whose to-do list feels overwhelming. One focus per page, no setup required. Just print and go.

Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools (dylanasdale.github.io).

## What's inside

| Page | What it's for |
|------|---------------|
| `pages/low-energy-task-list.md` | A tiny task list: pick one thing, do it, stop |
| `pages/brain-dump.md` | Get everything out of your head, no order, no judgment |
| `pages/body-doubling-card.md` | Body-doubling options so you're not working alone |
| `pages/rest-reminders.md` | Permission to rest — rest is productive |

Printable versions live in `printable/` as HTML files formatted to fit one sheet of paper each.

## Usage

Open any page in your browser and print it. No account, no signup, no install.

Copy-paste commands:

```bash
# Open the low-energy task list in your default browser
open printable/low-energy-task-list.html        # macOS
xdg-open printable/low-energy-task-list.html    # Linux
start printable/low-energy-task-list.html       # Windows

# Then print: Ctrl+P (or Cmd+P on Mac)
# Choose "Save as PDF" or your printer.
# Set margins to "None" or "Minimum" and enable background graphics.
```

Repeat for each page:

```bash
open printable/brain-dump.html
open printable/body-doubling-card.html
open printable/rest-reminders.html
```

Or open the Markdown sources in `pages/` to read or edit them.

## Credit

Created and published by **Asdale Dynamics, LLC** (Dylan Asdale, registered nurse turned AI author, Indiana). More plain-English AI guides at dylanasdale.github.io.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## Testing

This kit includes an offline test suite. Run it with:

```bash
npm test
```

All tests pass without network access.
