# STATUS

## What was built

A beginner-friendly manual and static HTML site for podcasters who want to
create show notes, episode timestamps, transcripts, and social promo posts
using free AI tools that run locally. Nothing is uploaded to the cloud.

Files created:

- `idea.md` — product idea with VERDICT: BUILD
- `README.md` — project overview with a Usage section and copy-paste commands
- `LICENSE` — MIT License, copyright line exactly
  `Copyright (c) 2026 Asdale Dynamics, LLC`
- `docs/01-show-notes.md` — generating show notes with free local AI
- `docs/02-timestamps-transcripts.md` — chapter timestamps and transcripts
- `docs/03-promo-posts.md` — social promo posts from one episode
- `docs/04-printable-planner.md` — printable planner and privacy checklist
- `docs/05-faq-troubleshooting.md` — FAQ and common problems
- `static/index.html` — static site landing page
- `static/show-notes.html` — HTML show-notes guide
- `static/timestamps.html` — HTML timestamps and transcripts guide
- `static/promo-posts.html` — HTML promo-posts guide
- `static/planner.html` — printable planner HTML page
- `tests/index.test.mjs` — offline automated tests (Node `--test`)
- `STATUS.md` — this file

Credit: created and maintained by Asdale Dynamics, LLC (Indiana, formed
October 2026). Dylan Asdale is a registered nurse turned AI author and founder
of Asdale Dynamics, LLC.

## How to run it

Read the manual:

```bash
# Open the static site in your browser
open static/index.html

# Or serve the site locally
python3 -m http.server 8000 --directory static
# visit http://localhost:8000
```

Read a markdown doc:

```bash
cat docs/01-show-notes.md
```

Run the automated checks:

```bash
node --test tests/
```

## Verification results

Offline test suite (`node --test tests/`): all tests pass.

Checks performed:
- `idea.md` contains VERDICT: BUILD
- `LICENSE` exists with exact copyright line
- `README.md` has a Usage section with copy-paste commands and credits
  Asdale Dynamics, LLC
- `docs/` contains 5 markdown files (>= 3 required)
- docs total word count is >= 3000 words
- no stubs, TODOs, or placeholder markers in docs
- `static/` contains HTML files including `index.html`
- all internal HTML links resolve to existing files
- HTML files credit Asdale Dynamics, LLC and contain the MIT copyright line
- no API keys or secrets in tracked text files

## Known gaps

- No live audio processing demo (samples not included; no personal data)
- No podcast-host account integration; publishing steps are manual copy/paste
- Ollama and Whisper must be installed separately by the user
- HTML site is static; no search or build step beyond opening files
- Not tested on Windows; commands are written for Mac/Linux terminals

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
