# 1. Show Notes with Free AI

Show notes are the short summary that appears under your episode in Apple
Podcasts, Spotify, and your podcast website. They tell listeners what the
episode is about, who was on it, and where to find resources you mention.

Most beginner podcasters write show notes by hand after every recording. It
takes an hour or more per episode, and it is easy to forget a detail. Some
podcasters pay an editor $50–$200 per episode just to write them. That adds up
fast, especially if you release weekly.

This guide shows you how to create show notes using free AI tools that run on
your own computer. Nothing leaves your machine. No credit card required.

## What you need

- A computer (Mac, Windows, or Linux)
- Your finished audio episode, saved as an MP3 or WAV file
- A free local AI tool. We recommend:
  - **Ollama** (runs large language models on your computer)
  - **Whisper** or **faster-whisper** (turns speech into text, locally)
  - A text editor (Notepad, TextEdit, VS Code, or Obsidian)

All of these are free and run offline once installed.

## Step 0: Install the tools (do this once)

### Install Ollama

1. Go to ollama.com and download Ollama for your operating system.
2. Install it and open the app.
3. In your terminal, pull a small, capable model:

```bash
ollama pull llama3.2:3b
```

This downloads a model that runs entirely on your computer. It is about 2 GB,
and once it is downloaded you never need an internet connection to use it.

### Install Whisper for transcripts (optional but recommended)

Whisper creates a text transcript of your episode. You do not need it for
every step, but it makes show notes much easier.

```bash
# Using pip (Python)
pip install faster-whisper
```

Or use the official Whisper from OpenAI:

```bash
pip install openai-whisper
```

Both run locally on your computer.

## Step 1: Get a transcript of your episode

If you already have a transcript, skip to Step 2. If not, create one with
Whisper.

```bash
# Transcribe your episode (English model, runs locally)
whisper my-episode.mp3 --model base --language English
```

This creates `my-episode.txt` in the same folder. Open it in your text editor.
Whisper is not perfect — proper names and unusual words may be slightly wrong —
but it is good enough to build show notes from.

**Privacy check:** Whisper runs locally. Your audio file never leaves your
computer.

## Step 2: Turn the transcript into show notes

Open your transcript in a text editor and copy the whole thing. Then open a
terminal and run Ollama with a prompt like this:

```bash
ollama run llama3.2:3b "You are a friendly podcast producer. Write show notes
for this podcast episode. Include: a 2-3 sentence summary, a bulleted list of
key topics discussed, any resources or links mentioned, and a short call to
action asking listeners to subscribe. Keep the tone warm and plain English.
Here is the transcript:

PASTE_YOUR_TRANSCRIPT_HERE"
```

Replace `PASTE_YOUR_TRANSCRIPT_HERE` with your actual transcript text.

Ollama will reply with show notes. Copy them into your text editor and save
them as `show-notes-episode-1.md`.

## Step 3: Edit for your voice

AI gives you a first draft, not a finished product. Read the show notes out
loud. Ask yourself:

- Does this sound like me?
- Did I leave out anything important?
- Are any names spelled wrong?
- Are the links correct?

Fix anything that sounds off. Add one personal sentence if you want — for
example, "I had so much fun recording this one." That human touch is what
keeps listeners coming back.

## Step 4: Publish

Copy your finished show notes into your podcast host (Anchor, Buzzsprout,
Transistor, or wherever you host). Paste them into the episode description
field. Save and publish.

## Time comparison

| Task | By hand | With free local AI |
|------|---------|-------------------|
| Transcribe episode | 1–2 hours | 5–10 minutes (automatic) |
| Write show notes | 30–60 minutes | 5–10 minutes |
| Edit and publish | 15 minutes | 10 minutes |
| **Total per episode** | **2–3 hours** | **20–30 minutes** |

## Next steps

When you are comfortable with show notes, move on to
[02-timestamps-transcripts.md](02-timestamps-transcripts.md) to add chapter
timestamps and a full transcript to your episode page.
