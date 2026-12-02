# Checkpad

**A fast, private notepad & checklist app with built-in AI — for Windows, macOS, and Linux.**

---

## Option 1: Easiest (1-Click App Installer)

1. Open **[Latest Release](../../releases/latest)**.
2. Download & open the installer for your OS — it automatically adds **Checkpad** to your **Start Menu / Applications / App Launcher**:
   - **Windows**: `Checkpad-Setup.exe`
   - **macOS**: `Checkpad.dmg`
   - **Linux**: `Checkpad.AppImage` or `.deb`

---

## Option 2: Copy-Paste in Terminal (Run Anywhere)

Install once, then launch anytime by typing `checkpad`:

```bash
npm i -g github:not-nff747/checkpad && checkpad
```

Or run without installing:

```bash
npx github:not-nff747/checkpad
```

---

## Features

- **Notes & Live Preview**: Clean markdown editor with distraction-free **Zen Mode** (`Ctrl+Shift+Z` / `Cmd+Shift+Z`).
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Instant search across all notes.
- **Checklists**: Priority tasks (`Urgent`, `High`, `Medium`, `Low`) with progress tracking.
- **Password Lock**: Lock any note with `AES-256-GCM` encryption.
- **AI Assistant (`Ctrl+J` / `Cmd+J`)**: Works with **LM Studio**, **`llama.cpp`**, **OpenAI**, **Claude**, and **Gemini**.
- **Built-in MCP & REST API**: Run `checkpad --mcp` for Claude Desktop/Cursor, or use `http://127.0.0.1:4173/api/notes`.

## License

MIT — see [LICENSE](LICENSE).
