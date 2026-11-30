---
license: BSD-3-Clause
language: Python
---

## Features
- Three ways to fetch: Plain HTTP with browser TLS fingerprints (`Fetcher`), a real browser for JavaScript-heavy pages, and persistent sessions for both.
- Parsing: CSS, XPath, text and regex search, with a Scrapy/Parsel-style API.
- Adaptive selectors: Can relocate elements after a site changes its markup.
- Spiders: Scrapy-like crawlers with concurrency, per-domain throttling, AutoThrottle, robots.txt support and pause/resume.
- Development mode: Caches responses on the first run so you can iterate on parsing without hitting the site again.
- Markdown output: `page.markdown()` turns any page into clean Markdown, and a ContentSpider crawls a whole site into a corpus.
- Exports: JSON, JSONL, CSV and XML from crawl results.
- CLI, shell and MCP: Scrape from the terminal, explore in an interactive shell, or let an agent use it through MCP.

## Strengths
- One library covers what usually takes requests, BeautifulSoup, Playwright and Scrapy together.
- Fast parser and full type hints, with high test coverage.
- Drop-in Scrapy integration if you already have Scrapy spiders.
- Very active: frequent releases and a large community.

## Watch out for
- Much of its marketing is about getting past bot protection; respect sites' terms and robots.txt, and don't hammer them.
- Browser fetchers need `scrapling install` and pull in a lot of dependencies.
- The README is full of sponsor ads for proxy services; you don't need any of them.
- Still 0.x, so APIs can shift between releases.

## Alternatives
- Scrapy: The long-standing crawling framework, very mature.
- BeautifulSoup with httpx: Simple and enough for static pages.
- Playwright: When you need full browser control rather than scraping.
- Crawl4AI or Firecrawl: Focused on turning sites into LLM-ready text.

## In depth
### Install

```bash
pip install "scrapling[fetchers]"
scrapling install            # downloads browsers for the browser fetchers
```

Other extras: `scrapling[shell]`, `scrapling[ai]` (MCP server), `scrapling[all]`.

### One page

```python
from scrapling.fetchers import Fetcher

page = Fetcher.get('https://quotes.toscrape.com/')
print(page.css('.quote .text::text').getall())
```

### A small spider

```python
from scrapling.spiders import Spider, Response

class QuotesSpider(Spider):
    name = "quotes"
    start_urls = ["https://quotes.toscrape.com/"]

    async def parse(self, response: Response):
        for quote in response.css('.quote'):
            yield {"text": quote.css('.text::text').get(),
                   "author": quote.css('.author::text').get()}

QuotesSpider().start().items.to_json("quotes.json")
```

### From the terminal

```bash
scrapling extract get 'https://quotes.toscrape.com/' quotes.md
```
