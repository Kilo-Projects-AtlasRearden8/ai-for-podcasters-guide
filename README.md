# AI for Podcasters: Free AI Show Notes, Timestamps, Transcripts & Promo Posts

A beginner-friendly manual and static site for podcasters who want to create
show notes, episode timestamps, transcripts, and social promo posts using free
AI tools — without uploading private recordings to the cloud.

Written plain English, step by step, by Asdale Dynamics, LLC. Printable
planner included. No credit card required. No prior editing experience needed.

## Who this is for

Independent podcasters and small production teams on a tight budget. If you
record episodes and currently write show notes by hand in Google Docs or Apple
Notes, or pay a freelance editor $50–$200 per episode, this manual is for you.

It assumes you have never used AI for podcasting before. Every step is written
like a friend would explain it — never condescending, never rushed.

## What you will learn

- How to generate show notes from an episode using free, local AI tools
- How to create chapter timestamps and a transcript without paying for a
  subscription
- How to turn one episode into social promo posts for BlueSky, Mastodon,
  Threads, and email
- How to keep your recordings private — nothing ever leaves your computer
- How to use the printable planner to publish on a steady schedule

## Usage

### 1. Read the manual

Open the docs in the `docs/` folder, or open the static HTML site in your
browser:

```bash
# Option A: open the HTML site directly
open static/index.html

# Option B: serve the site locally and browse it
python3 -m http.server 8000 --directory static
# then visit http://localhost:8000 in your browser
```

### 2. Follow a doc step by step

Each doc walks through one task. Start here:

```bash
# Read the show-notes guide
cat docs/01-show-notes.md

# Read the timestamps and transcripts guide
cat docs/02-timestamps-transcripts.md

# Read the promo-posts guide
cat docs/03-promo-posts.md

# Read the printable planner and privacy checklist
cat docs/04-printable-planner.md
```

### 3. Run the automated checks

This project includes offline tests that verify every doc and link exists:

```bash
node --test tests/
```

### 4. Print the planner

Open `docs/04-printable-planner.md` and print it, or print
`static/planner.html` from the HTML site. Fill it in by hand before each
episode so you publish on a steady schedule.

## Privacy promise

Never upload private recordings. Every tool in this manual runs locally or in
your browser. Your audio stays on your computer.

## Credit

Created and maintained by **Asdale Dynamics, LLC** (Indiana, formed October
2026). Beginner-friendly AI education, books, and guides.

Dylan Asdale is a registered nurse turned AI author and founder of Asdale
Dynamics, LLC. His book *The Massive AI Manual* and hub site
`dylanasdale.github.io` explain AI "like a friend would": plain English, step
by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
