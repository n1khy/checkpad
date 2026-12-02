# Checkpad

**A simple, fast, private notepad & checklist app with built-in AI — for Windows, macOS, and Linux.**

Write notes, manage daily checklists, lock private notes with a password, and optionally use AI to polish your writing. Everything stays on your computer.

---

## Download (No Coding Required)

1. Go to the **[Releases page](../../releases/latest)**.
2. Download the installer for your computer:
   - **Windows**: `Checkpad-Setup.exe` (double-click to install)
   - **macOS**: `Checkpad.dmg` (open and drag to Applications)
   - **Linux**: `Checkpad.AppImage` (right-click → Properties → Allow executing, then double-click) or `.deb`
3. Open **Checkpad** and start writing.

---

## What You Can Do

- **Notes**: Clean writing space with live formatting preview, word count, and distraction-free **Zen Mode** (`Ctrl+Shift+Z` / `Cmd+Shift+Z`).
- **Checklists**: Track tasks with priorities (`Urgent`, `High`, `Medium`, `Low`) and see your progress at a glance.
- **Password Lock**: Lock any sensitive note with a password (`AES-256-GCM` encryption). Only you can unlock it.
- **Themes**: Switch between **Dark Abyss**, **Aurora Glass**, and **Neon Flux** anytime.
- **100% Private**: Your notes and checklists are saved locally on your device — no account or cloud required.

---

## Keyboard Shortcuts

| Action | Windows / Linux | macOS |
|---|---|---|
| Zen Mode (hide sidebar) | `Ctrl + Shift + Z` | `Cmd + Shift + Z` |
| New Note | `Ctrl + N` | `Cmd + N` |
| Save | `Ctrl + S` | `Cmd + S` |

---

## For Developers (Build from Source)

```bash
git clone https://github.com/not-nff747/checkpad.git
cd checkpad
npm install
npm test
npm start
```

Build installers for your OS:
```bash
npm run build:win    # Windows (.exe)
npm run build:mac    # macOS (.dmg)
npm run build:linux  # Linux (.AppImage, .deb)
```

## License

MIT License — see [LICENSE](LICENSE).
