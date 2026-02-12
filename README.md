# Checkpad

**Advanced Notepad & Checklist with AI Integration**

A powerful, feature-rich desktop application for notes, checklists, snippets, and code with built-in AI assistance, drawing tools, and customizable themes.

## Features

✨ **Note Taking**
- Rich text editing with markdown support
- Live preview for markdown rendering
- Word count, character count, and read time estimates
- Find & Replace functionality
- Zen Mode for distraction-free writing

📋 **Checklists**
- Create and manage task lists
- Priority levels (Urgent, High, Medium, Low)
- Due dates and auto-sorting
- Progress tracking with visual rings
- Export to Markdown

💻 **Code Snippets**
- 50+ language support with syntax highlighting
- Live preview for HTML/CSS
- Code execution capabilities
- Auto-language detection
- Snippet library

🎨 **Pro Features**
- Custom background patterns and colors
- 40+ SVG stickers for decoration
- 13 beautiful themes (Aurora Glass, Neon Flux, Dark Abyss, Cyberpunk, Kawaii, and more)
- Font customization (size, family, line height)
- Drawing canvas with undo/redo

🤖 **AI Integration**
- Multiple AI provider support (OpenAI, Claude, Gemini)
- Text enhancement (improve writing, rewrite, fix grammar, summarize)
- Auto-organize notes into tasks
- Smart deadline suggestions
- Multi-API profiles

🔒 **Security**
- AES-256-GCM note encryption with password protection
- PBKDF2 key derivation
- Secure local data storage
- No cloud sync (your data stays on your computer)

⚙️ **Tools & Utilities**
- System app launcher (Calculator, Terminal, File Manager, etc.)
- Reminders with time-based notifications
- Drawing tools with color and size customization
- Word goal tracking
- Focus timer

## Installation

### Option 1: Download & Extract
1. Download `Checkpad-Setup.zip` from [Releases](../../releases)
2. Extract the zip file to any folder
3. Run `Checkpad.exe`

### Option 2: Build from Source
```bash
git clone <repo-url>
cd checkpad
npm install
npm start
```

## Building

To create a distributable package:
```bash
npm run build
```

This generates a Windows installer in the `dist/` directory.

## System Requirements

- Windows 10 or later (x64)
- 300 MB free disk space
- No additional software required (Electron runtime included)

## Usage

### Keyboard Shortcuts
- `Ctrl + N` - New note
- `Ctrl + S` - Save note
- `Ctrl + K` - Search notes
- `Ctrl + J` - Open AI Palette
- `Ctrl + Shift + T` - Toggle theme
- `Ctrl + ,` - Settings
- `Ctrl + Shift + Z` - Zen Mode
- `Ctrl + Shift + P` - Pro Studio
- `Ctrl + H` - Find & Replace
- `F11` - Toggle fullscreen

### Tips
- Use **Zen Mode** for focused writing (Ctrl+Shift+Z)
- **AI Palette** works on selected text or entire note (Ctrl+J)
- **Draw** on the embedded canvas (Ctrl+Shift+D)
- **Encrypt sensitive notes** with strong passwords
- Set **Word Goals** to track writing progress

## Settings

Configure in **Settings** (Ctrl+,):
- **Theme**: 13 beautiful color schemes
- **AI Provider**: OpenAI, Claude, or Google Gemini
- **API Key**: Your AI service credentials
- **Font**: Choose from system fonts
- **Autosave**: Enable/disable automatic saving
- **Spellcheck**: Enable/disable spell checking

## Data Storage

All your notes, checklists, and settings are stored locally:
- Windows: `%APPDATA%/Checkpad/`
- Encrypted notes are password-protected with AES-256-GCM
- No data is sent to external servers (except for AI requests if configured)

## License

MIT License - see [LICENSE](LICENSE) file for details

## Credits

**Created by**: Frozen Flame  
**Built with**: Electron, Remixicon, Web Crypto API

## Support

For issues, feature requests, or feedback, please open an issue on GitHub.

---

**Made with ❄️ by Frozen Flame**
