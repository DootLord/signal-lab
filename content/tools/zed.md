---
license: GPL-3.0 (editor), Apache-2.0 (GPUI)
language: Rust
---

## Features
- Fast: Written in Rust with its own GPU-accelerated UI framework, GPUI.
- Language support: Built-in language servers and Tree-sitter for syntax and code navigation.
- Agent panel: Chat with and run agents using hosted models, your own API keys or local models through Ollama.
- External agents: Run Claude Code, Gemini CLI and others inside Zed through the Agent Client Protocol (ACP), which Zed created.
- Edit predictions: Inline next-edit suggestions.
- Collaboration: Share a project and edit together in real time, with voice and screen sharing.
- Vim and Helix modes: Well-supported modal editing.
- Cross-platform: macOS, Linux and Windows.

## Strengths
- Noticeably faster than Electron-based editors, especially on large repos.
- AI features are part of the editor, and you can bring your own models.
- Sensible defaults: useful without spending a day on configuration.
- Open source and moving quickly, with weekly releases.

## Watch out for
- The extension ecosystem is much smaller than VS Code's.
- Debugger support is newer and less mature than in VS Code or JetBrains IDEs.
- Some language-specific tooling you rely on may not have a Zed equivalent yet.
- The hosted AI features need a Zed account; bring your own key if you'd rather not.

## Alternatives
- VS Code: The default, with the biggest extension ecosystem.
- Cursor: A VS Code fork built around AI.
- Neovim: Fast and endlessly configurable, if you're willing to configure it.
- JetBrains IDEs: Deep language-specific tooling and refactoring.

## In depth
### Install

```bash
brew install --cask zed          # macOS
curl -f https://zed.dev/install.sh | sh   # macOS / Linux
# Windows: https://zed.dev/download
zed .                            # open the current folder
```

### Settings worth knowing
Open settings with `Ctrl+,` (`Cmd+,` on macOS). A few useful ones:

```json
{
  "vim_mode": true,
  "format_on_save": "on",
  "buffer_font_size": 14,
  "theme": "One Dark"
}
```

### Good to know
- Install the Zed CLI from the command palette ("cli: install") if `zed` isn't on your PATH.
- Import your VS Code keybindings by choosing the VS Code base keymap.
