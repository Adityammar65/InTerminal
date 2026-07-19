# InTerminal

InTerminal is a web-based terminal simulator built with React and Vite. It is designed as an interactive learning platform that helps users understand and practice terminal commands in a safe virtual environment without affecting their real operating system.

The application supports multiple operating systems, including Windows Command Prompt, Linux Bash, and macOS Terminal. Users can choose between Sandbox Mode for free exploration and Challenge Mode for guided learning through structured missions.

---

## Features

- Windows Command Prompt simulation
- Linux Bash simulation (planned)
- macOS Terminal simulation (planned)
- Sandbox Mode
- Challenge Mode
- Virtual File System
- Command execution engine
- Interactive terminal interface
- Command history
- Keyboard navigation
- Modular command architecture
- Responsive user interface

---

## Built With

- React
- Vite
- React Router DOM
- Tailwind CSS
- JavaScript (ES6)

---

## Project Structure

```text
src
├── assets
├── commands
│   ├── windows
│   ├── linux
│   └── macos
├── components
│   ├── common
│   ├── guide
│   ├── layout
│   └── terminal
├── config
├── constants
├── context
├── data
│   ├── challenges
│   ├── docs
│   └── filesystem
├── engine
├── hooks
├── pages
├── router
├── services
├── styles
└── utils
```

---

## Application Flow

```text
Home
    │
    ▼
Choose Terminal
    │
    ├── Windows
    ├── Linux
    └── macOS
    │
    ▼
Choose Mode
    │
    ├── Challenge
    └── Sandbox
    │
    ▼
Terminal
```

---

## Architecture

```text
Terminal
    │
    ▼
useTerminal
    │
    ▼
CommandExecutor
    │
    ▼
VirtualFileSystem
    │
    ├── pwd()
    ├── list()
    ├── cd()
    ├── mkdir()
    ├── rename()
    ├── move()
    ├── copy()
    ├── delete()
    └── tree()
```

Each command communicates with the Virtual File System through the Command Executor instead of accessing the file system directly. This architecture keeps the application modular, scalable, and easier to maintain.

---

## Available Commands

### Windows

Current implementation

```text
cd
cls
copy
del
dir
echo
help
hostname
ipconfig
mkdir
move
ping
rename
systeminfo
taskkill
tasklist
tree
whoami
```

Linux and macOS commands will be added progressively.

---

## Virtual File System

The application uses a custom virtual file system to simulate file and directory operations. Every command operates on this virtual environment, ensuring that no real files or folders on the user's computer are modified.

Example structure:

```text
C:
│
├── Users
│   └── InTerminal
│       ├── Desktop
│       ├── Documents
│       ├── Downloads
│       ├── Pictures
│       └── readme.txt
│
├── Windows
└── ProgramFiles
```

---

## Modes

### Sandbox Mode

Sandbox Mode allows users to freely explore the terminal environment, execute commands, and learn how they work without any objectives or restrictions.

### Challenge Mode

Challenge Mode provides structured learning through a series of missions. Each challenge introduces a command, explains its syntax, and requires the user to complete specific tasks before progressing.

---

## Installation

Clone the repository.

```bash
git clone https://github.com/your-username/InTerminal.git
```

Move into the project directory.

```bash
cd InTerminal
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Build for production.

```bash
npm run build
```

Preview the production build.

```bash
npm run preview
```

---

## Future Plans

- Complete Linux terminal implementation
- Complete macOS terminal implementation
- Persistent user progress
- Achievement system
- XP and leveling
- Interactive tutorials
- Auto-complete support
- Command suggestions
- Better error handling
- More built-in commands
- File editing simulation
- Terminal themes
- Keyboard shortcuts
- Accessibility improvements

---

## License

This project is intended for educational purposes and terminal command learning.
