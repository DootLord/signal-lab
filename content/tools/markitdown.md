---
license: MIT
language: Python
---

## Features
- Many inputs: PDF, Word, PowerPoint, Excel, HTML, CSV, JSON, XML, ZIP, EPUB and YouTube URLs.
- Keeps structure: Headings, lists, tables and links come through as Markdown.
- Images and audio: EXIF metadata and captions for images, and transcription for audio.
- CLI and library: `markitdown file.pdf -o file.md`, or `MarkItDown().convert()` in Python.
- Install only what you need: Optional dependency groups for each format.
- Plugins: Third-party converters, off by default.

## Strengths
- Output is designed for LLMs: compact Markdown that models read well and tokenises cheaply.
- One tool instead of a different library per file type.
- Small, easy to embed in a pipeline, and MIT-licensed.
- Backed by Microsoft and very widely used.

## Watch out for
- It isn't for high-fidelity conversion meant for people to read; complex layouts lose detail.
- It reads files with the permissions of the process running it, so sanitise inputs when they come from untrusted users.
- Image captioning and audio transcription call web-hosted services.
- Scanned PDFs need OCR, through the optional Azure Document Intelligence integration, which is billable.

## Alternatives
- Pandoc: Converts between dozens of formats with far more control, but isn't tuned for LLM input.
- Docling: IBM's converter with stronger layout and table analysis for complex PDFs.
- Unstructured: A heavier pipeline for chunking documents for RAG.

## In depth
### Install and convert

```bash
pip install 'markitdown[all]'   # Python 3.10 to 3.14
markitdown report.pdf -o report.md
cat page.html | markitdown
```

### From Python

```python
from markitdown import MarkItDown

md = MarkItDown(enable_plugins=False)
result = md.convert("budget.xlsx")
print(result.text_content)
```

### Install only some formats

```bash
pip install 'markitdown[pdf,docx,pptx]'
```
