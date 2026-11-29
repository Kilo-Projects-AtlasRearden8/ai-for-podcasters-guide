# 5. FAQ & Troubleshooting

This guide answers the most common questions beginner podcasters ask when they
start using free local AI for show notes, timestamps, transcripts, and promo
posts. If something goes wrong, check here first.

## Frequently asked questions

### Do I need to pay for anything?

No. Every tool in this manual is free: Ollama, Whisper, faster-whisper, and a
plain text editor. There is no subscription, no credit card, and no usage limit
that locks you out. The only thing you might pay for is your podcast host, and
many hosts have a free tier.

### Do I need an internet connection?

You need internet once, to download Ollama and Whisper. After that, everything
runs on your computer. You can unplug your Wi-Fi and still generate show notes,
timestamps, transcripts, and promo posts.

### Will the AI use my recordings to train its models?

Not if you use local tools. Ollama and Whisper run on your computer. Your audio
and transcripts never leave your machine, so they cannot be used to train a
cloud model. This is the safest way to use AI with private recordings.

### Which model should I use in Ollama?

We recommend `llama3.2:3b`. It is small (about 2 GB), fast, and good enough for
show notes, timestamps, and promo posts. If you have a slower computer and even
that feels sluggish, try `llama3.2:1b`. If you want better quality and your
computer can handle it, try `llama3.1:8b`.

To list models you have downloaded:

```bash
ollama list
```

To remove a model you no longer need:

```bash
ollama rm llama3.2:3b
```

### How accurate is Whisper?

Whisper is very good, but not perfect. It may misspell names, technical terms,
or uncommon words. Always skim the transcript and fix names before you build
show notes from it. The `base` model is fast; the `small` or `medium` models
are more accurate but slower.

### Do I have to use all of these tools?

No. Use what helps you. Some podcasters only want show notes. Others want
transcripts for accessibility. Others want promo posts to save time on social
media. Pick the steps that fit your show and skip the rest.

### Can I use this on a phone or tablet?

The local AI tools in this manual need a computer. You can listen to episodes
and post to social media from your phone, but run Ollama and Whisper on your
Mac, Windows PC, or Linux machine.

### What if my episode has multiple speakers?

Whisper handles multiple speakers reasonably well, but it does not always label
who said what. If speaker labels matter to you, add them by hand when you edit
the transcript. You can also note "Guest:" and "Host:" in your show notes
manually.

## Common problems and fixes

### Problem: Ollama says "model not found"

**Fix:** You need to download the model first. Run:

```bash
ollama pull llama3.2:3b
```

Then try your command again.

### Problem: Ollama is slow or freezes my computer

**Fix:** Use a smaller model:

```bash
ollama pull llama3.2:1b
ollama run llama3.2:1b "..."
```

Close other heavy apps (web browsers with many tabs, video editors) while
Ollama runs. If your computer has very little memory, keep prompts short.

### Problem: Whisper says command not found

**Fix:** Whisper may not be installed, or it may not be in your terminal's
PATH. Install it:

```bash
pip install faster-whisper
```

Then run:

```bash
python3 -m faster_whisper my-episode.mp3
```

Or use the official OpenAI Whisper:

```bash
pip install openai-whisper
whisper my-episode.mp3 --model base
```

### Problem: Transcript has wrong names

**Fix:** Whisper mishears names sometimes. Open the transcript, search for the
name, and correct it by hand. You only need to do this once per episode.

### Problem: Show notes sound robotic

**Fix:** AI gives you a first draft. Rewrite sentences in your own voice, add a
personal detail, and read it out loud before publishing. Listeners follow
people, not bots.

### Problem: I cannot hear the timestamp I generated

**Fix:** Open your audio episode in any player and jump to the timestamp. If it
does not match the chapter title, edit the time by hand in your chapters file.

### Problem: I missed a week of publishing

**Fix:** That is okay. Podcasting is a marathon. Skip a week if you need to,
come back the next week, and keep going. Use the printable planner to get back
on track without guilt.

## Quick reference: commands at a glance

Install (once):

```bash
ollama pull llama3.2:3b
pip install faster-whisper
```

Transcribe an episode:

```bash
whisper my-episode.mp3 --model base --language English
```

Generate show notes:

```bash
ollama run llama3.2:3b "write show notes for this transcript: ..."
```

List downloaded models:

```bash
ollama list
```

## Credit

Created by **Asdale Dynamics, LLC** (Indiana, formed October 2026).
Beginner-friendly AI education, books, and guides.

Dylan Asdale is a registered nurse turned AI author and founder of Asdale
Dynamics, LLC. His book *The Massive AI Manual* and hub site
`dylanasdale.github.io` explain AI "like a friend would": plain English, step
by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
