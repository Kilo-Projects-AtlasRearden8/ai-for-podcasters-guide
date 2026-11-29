# 2. Timestamps and Transcripts

Timestamps (also called chapters) let listeners jump to the part of your
episode they care about. A transcript makes your episode accessible to people
who are deaf or hard of hearing, helps your show show up in search results,
and lets listeners skim your content before deciding to listen.

Both are free to create with local AI tools. Nothing is uploaded.

## What you need

- Your finished audio episode (MP3 or WAV)
- Whisper or faster-whisper (installed in the previous guide)
- A text editor
- Optional: a podcast host that supports chapter files (most do)

## Step 1: Create a transcript

Run Whisper on your episode:

```bash
whisper my-episode.mp3 --model base --language English --output_format txt
```

This creates `my-episode.txt`. Open it and skim it. Whisper breaks the text
into segments with timestamps, but the plain text output is easiest to read.

For a more detailed transcript with timestamps built in, use the SRT output:

```bash
whisper my-episode.mp3 --model base --language English --output_format srt
```

This creates `my-episode.srt`, a subtitle file that many video and audio
players can display.

**Tip:** The `base` model is fast and good enough for most podcasts. If names
keep coming out wrong, try `--model small` or `--model medium` for better
accuracy at the cost of more time.

## Step 2: Turn the transcript into chapter timestamps

Most podcast apps show chapters as a list like this:

```
00:00 - Intro
02:15 - The guest's background
08:40 - The main story
19:30 - What I learned
34:10 - Outro and call to action
```

You can generate these from your transcript with Ollama. Copy your transcript
and run:

```bash
ollama run llama3.2:3b "You are a podcast editor. Read this transcript and
create chapter timestamps. For each chapter, give the start time in MM:SS
format and a short, plain-English title. Aim for 6-10 chapters across the
episode. Only include times that actually appear in the transcript. Format
each chapter as:

MM:SS - Title

Here is the transcript:

PASTE_TRANSCRIPT_HERE"
```

Ollama will return a list of timestamps. Copy them into your text editor and
save as `chapters-episode-1.txt`.

## Step 3: Check the timestamps against your audio

Open your episode in any audio player. Jump to each timestamp and make sure it
matches the chapter title. If a timestamp is off by a few seconds, fix it by
hand. Listeners trust chapters that line up with what they hear.

## Step 4: Add the transcript to your episode page

Publish the transcript alongside your episode. Options:

- Paste the full transcript into your podcast website's show notes
- Upload the `.srt` file to YouTube if you post video versions
- Offer a "Read the transcript" link on your episode page

A transcript also helps your episode show up when people search for topics you
discussed. That is free marketing.

## Privacy check

Whisper and Ollama both run locally. Your audio file and transcript never
leave your computer. You do not need to create an account, enter a credit
card, or upload anything to a cloud service.

## Next steps

Now that your episode has show notes, timestamps, and a transcript, turn it
into social promo posts. Continue with
[03-promo-posts.md](03-promo-posts.md).
