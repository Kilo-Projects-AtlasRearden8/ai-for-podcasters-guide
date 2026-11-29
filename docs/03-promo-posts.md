# 3. Promo Posts from One Episode

One episode can become many social posts. You do not need to write each one
from scratch. With free local AI, you can turn a single transcript into promo
posts for BlueSky, Mastodon, Threads, and your email newsletter — all in
about ten minutes.

This guide shows you how. Nothing is uploaded. No credit card required.

## What you need

- Your episode transcript (from the previous guide)
- Ollama with the `llama3.2:3b` model (installed in the show-notes guide)
- A text editor
- Accounts where you want to post (BlueSky, Mastodon, Threads, email)

## Step 1: Choose one "hook" from the episode

Pick the most interesting moment — a surprising fact, a funny story, or a
useful tip. Open your transcript and find it. Copy one or two paragraphs
around that moment.

If you are not sure what the hook is, ask Ollama:

```bash
ollama run llama3.2:3b "Read this podcast transcript and pick the three most
shareable, surprising, or useful moments. For each one, give a one-sentence
explanation of why a listener would care. Keep it plain English.

PASTE_TRANSCRIPT_HERE"
```

Choose the moment that excites you most. That is your hook.

## Step 2: Write one long post (your "anchor post")

Write a 2–3 paragraph post that tells the hook in plain English. Include:

- What happened in the episode
- Why it matters
- A link to the full episode
- A short call to action (for example, "Listen here" or "Tell me what you
  think")

Use Ollama to draft it, then rewrite it in your own voice:

```bash
ollama run llama3.2:3b "Write a warm, plain-English social media post about
this podcast episode moment. Include a hook, a short explanation, a link to
the episode, and a call to action. Keep it under 250 words. Do not sound like
a robot.

HOOK: PASTE_YOUR_HOOK_HERE
LINK: https://yourpodcast.com/episode-1"
```

Save this as your anchor post. Publish it first on your main platform.

## Step 3: Slice it into shorter posts

From your anchor post, create 3–4 shorter posts:

- **BlueSky / Mastodon:** One short paragraph + link (under 280 characters)
- **Threads:** One punchy sentence + question + link
- **Email newsletter:** A slightly longer version with a "read more" link

Use Ollama to generate variations, then edit each one by hand:

```bash
ollama run llama3.2:3b "Turn this podcast promo post into three short social
media posts for BlueSky, Mastodon, and Threads. Keep each under 280
characters. Warm, friendly tone, plain English. Include the link
https://yourpodcast.com/episode-1 in each.

ANCHOR POST: PASTE_YOUR_ANCHOR_POST_HERE"
```

## Step 4: Schedule across the week

You do not have to post everything on release day. Spread them out:

- **Release day:** Anchor post + one short post
- **Day 2:** A different short post
- **Day 4:** The email newsletter
- **Day 7:** A reminder post ("Still listening? Here is the link again")

This keeps your episode in front of listeners without you writing new content
every day.

## Step 5: Keep it human

AI drafts are starting points. Read every post out loud before publishing.
If it does not sound like you, rewrite it. Add an emoji or a personal detail
if it fits your style. Listeners follow people, not bots.

## Privacy check

Ollama runs locally. Your transcript and draft posts never leave your
computer. You only paste the final, public text into social apps.

## Next steps

Use the printable planner to keep your publishing steady. Continue with
[04-printable-planner.md](04-printable-planner.md).
