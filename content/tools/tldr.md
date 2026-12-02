---
license: CC BY 4.0
language: Markdown
---

## Features
- Examples first: Each page shows the handful of commands people actually run, not the full option list.
- Broad coverage: Thousands of pages for Linux, macOS, Windows, the BSDs, Android and more.
- Translations: Pages in around 40 languages.
- Plain Markdown: Pages live in one repo and anyone can improve them with a pull request.
- Many clients: Official clients in Rust, Python and Node.js, plus community ones.
- Web and PDF: A browser client that works offline, and a PDF of every page.

## Strengths
- The fastest way to remember `tar`, `find` or `ffmpeg` flags.
- The Rust client `tlrc` is fast and works offline once its cache is synced.
- Community-maintained for over a decade, with a strict style guide that keeps pages consistent.
- Great for learning commands you've never used.

## Watch out for
- Pages cover the common cases only; you'll still need the man page for anything unusual.
- Quality and coverage vary for niche tools and for translations.
- The Node.js client has fallen behind; use `tlrc` instead.
- The old tldr.sh asset domain is being retired, so very old clients may need updating.

## Alternatives
- cheat.sh: Similar cheat sheets over curl, with community and StackOverflow answers mixed in.
- navi: An interactive cheat sheet tool where you fill in the arguments.
- man: The full reference, when you need every flag.

## In depth
### Install the recommended client

```bash
brew install tlrc
cargo install tlrc --locked
winget install tldr-pages.tlrc
```

### Use it

```bash
tldr tar
tldr --platform windows robocopy
tldr --update
```

### Good to know
- Can't find a page? The contributing guide makes adding one a small, friendly first pull request.
