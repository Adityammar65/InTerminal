// Windows lessons roadmap — 8 lessons total, Lesson 1 fully implemented
// Interactive tasks are checked any order, separately like sandbox (each command validated via regex)

export const windowsLessons = [
  { id: 1, title: "Lesson 1 — Getting Started", status: "available" },
  { id: 2, title: "Lesson 2 — Navigating the File System", status: "available" },
  { id: 3, title: "Lesson 3 — Exploring Files and Directories", status: "available" },
  { id: 4, title: "Lesson 4 — Directory Management", status: "upcoming" },
  { id: 5, title: "Lesson 5 — File Operations", status: "upcoming" },
  { id: 6, title: "Lesson 6 — System Information", status: "upcoming" },
  { id: 7, title: "Lesson 7 — Networking", status: "upcoming" },
  { id: 8, title: "Lesson 8 — Process Management", status: "upcoming" },
];

export const windowsLesson1 = {
  id: 1,
  title: "Lesson 1 — Getting Started",
  totalLessons: 8,
  goal: "Understand the Windows command line and basic command structure.",
  topics: [
    {
      id: "what-is-cmd",
      title: "What is Command Prompt?",
      description:
        "Command Prompt (CMD.exe) is a text-based interface for interacting with Windows. You type commands and press Enter to execute them. The prompt shows your current location, e.g. C:\\Users\\InTerminal> , followed by a blinking cursor where you type.",
      details: [
        "Built-in interpreter for Windows — Microsoft Windows [Version 10.0.26100]",
        "Prompt format: <path> + >  (e.g. C:\\Users\\InTerminal>)",
        "Type a command and press Enter to run it",
      ],
    },
    {
      id: "syntax",
      title: "Command syntax",
      description:
        "Every command follows the same structure: COMMAND [arguments] [options]. Arguments tell the command what to act on; options (flags like -h) modify how it behaves.",
      syntax: "COMMAND [arguments] [options]",
      note: "Use -h to see help for any command, e.g. whoami -h or hostname -h",
      breakdown: [
        "COMMAND — the program to run (e.g. whoami)",
        "ARGUMENT — extra info (e.g. echo Hello)",
        "OPTION — flag starting with - (e.g. -h for help)",
      ],
    },
    {
      id: "commands-args",
      title: "Commands and arguments",
      description:
        "Some commands need no arguments (whoami), some take text (echo Hello), and all support -h to show their guide.",
      examples: [
        { cmd: "echo Hello InTerminal", desc: "echo displays the text you give it" },
        { cmd: "help -h", desc: "shows help information" },
      ],
    },
    {
      id: "current-info",
      title: "Current user and computer information",
      description:
        "Two quick commands reveal who and where you are. They are safe to try repeatedly.",
      commands: [
        { name: "whoami", syntax: "whoami", expected: "INTERMINAL-PC\\InTerminal", desc: "Displays the current user name." },
        { name: "hostname", syntax: "hostname", expected: "INTERMINAL-PC", desc: "Displays the computer's host name." },
      ],
    },
  ],
  // Interactive tasks — each validated separately like sandbox, any order
  tasks: [
    { id: "help-h", label: "help -h", test: /^help\s+-h$/i, hint: "Try help -h to see help format" },
    { id: "echo", label: "echo Hello", test: /^echo\s+.+/i, hint: "Try echo Hello InTerminal" },
    { id: "whoami", label: "whoami", test: /^whoami$/i, hint: "Try whoami" },
    { id: "hostname", label: "hostname", test: /^hostname$/i, hint: "Try hostname" },
  ],
  tryIt: ["help -h", "echo Hello InTerminal", "whoami", "hostname", "whoami -h", "hostname -h"],
  tip: "There is no pass/fail here — explore freely. Use reboot to reset, exit to return, and -h for help on any command.",
};

export const windowsLesson2 = {
  id: 2,
  title: "Lesson 2 — Navigating the File System",
  totalLessons: 8,
  goal: "Learn how to navigate between directories.",
  topics: [
    {
      id: "current-directory",
      title: "Current directory",
      description:
        "The prompt always shows where you are, e.g. C:\\Users\\InTerminal> . Running cd without arguments brings you back to your home folder. Use dir to list what is inside the current directory.",
      details: [
        "Prompt = your location (C:\\Users\\InTerminal>)",
        "cd  — no argument → go to home C:\\Users\\InTerminal",
        "dir — lists files and folders in the current directory",
      ],
      syntax: "cd",
      examples: ["cd", "dir"],
    },
    {
      id: "absolute-paths",
      title: "Absolute paths",
      description:
        "Absolute paths start from the root and begin with C:\\ . They work from anywhere, no matter where you currently are.",
      syntax: "cd C:\\Users\\Public",
      note: "Starts with C:\\ — absolute, independent of current location",
      examples: ["cd C:\\Users\\Public", String.raw`cd C:\Windows`, String.raw`cd C:\Users\InTerminal\Documents`],
      breakdown: ["C:\\ — drive root", "Users\\Public — full path from root"],
    },
    {
      id: "relative-paths",
      title: "Relative paths",
      description:
        "Relative paths are relative to your current directory. No drive letter, no leading \\ . From C:\\Users\\InTerminal, typing cd Documents goes to C:\\Users\\InTerminal\\Documents.",
      syntax: "cd Documents",
      note: "No C:\\ — relative to where you are now",
      examples: ["cd Documents", "cd Desktop", "cd Downloads"],
      breakdown: ["Documents — child of current directory", "Desktop — another child"],
    },
    {
      id: "parent-directory",
      title: "Parent directory",
      description:
        ".. means the parent directory (one level up). Use cd .. to go up, cd ..\\.. to go up two levels. . means the current directory.",
      syntax: "cd ..",
      note: ".. = parent, . = current",
      examples: ["cd ..", "cd ..\\.."],
      breakdown: ["cd .. — from C:\\Users\\InTerminal to C:\\Users", "cd ..\\.. — to C:\\"],
    },
    {
      id: "changing-directories",
      title: "Changing directories",
      description:
        "The cd command changes directory. Syntax is cd [path]. Use cd -h to see its guide. Combine absolute, relative and .. as needed.",
      syntax: "cd [path]",
      note: "Use -h everywhere: cd -h",
      examples: ["cd -h", "cd ..", "cd Documents", String.raw`cd C:\Windows`],
      breakdown: ["cd -h — show help", "cd [path] — change to path"],
    },
  ],
  tasks: [
    { id: "cd-help", label: "cd -h", test: /^cd\s+-h$/i, hint: "Try cd -h" },
    { id: "cd-home", label: "cd", test: /^cd$/i, hint: "Try cd to return home" },
    { id: "cd-relative", label: "cd Documents", test: /^cd\s+Documents$/i, hint: "From home, try cd Documents" },
    { id: "cd-parent", label: "cd ..", test: /^cd\s+\.\.$/i, hint: "Try cd .. to go to parent" },
    { id: "cd-absolute", label: String.raw`cd C:\Users\Public`, test: /^cd\s+C:[\\/]Users[\\/]Public$/i, hint: String.raw`Try cd C:\Users\Public` },
  ],
  tryIt: ["cd -h", "dir", "cd", String.raw`cd C:\Windows`, "cd ..", "cd Documents"],
  tip: "Tip: combine them — cd .. then cd Documents, or jump absolute with cd C:\\Users\\Public. Use dir after cd to see where you are.",
};

export const windowsLesson3 = {
  id: 3,
  title: "Lesson 3 — Exploring Files and Directories",
  totalLessons: 8,
  goal: "Learn how to inspect the contents of a directory.",
  topics: [
    {
      id: "listing-files",
      title: "Listing files",
      description:
        "Use dir to list files and folders in the current directory. It shows names, sizes and whether an entry is a directory (<DIR>).",
      syntax: "dir",
      note: "Run dir with no options to see normal listing",
      examples: ["dir", "dir -h"],
      breakdown: ["dir — lists current directory", "<DIR> — marks a folder"],
    },
    {
      id: "hidden-files",
      title: "Hidden files",
      description:
        "Some files are hidden (e.g. secret.txt in Documents). Normal dir hides them. Use dir /a to show all files including hidden and system files.",
      syntax: "dir /a",
      note: "Hidden files have the hidden attribute — only dir /a reveals them",
      examples: ["dir", "dir /a", "dir /a:h"],
      breakdown: ["dir — hides hidden files", "dir /a — shows all including hidden"],
    },
    {
      id: "directory-information",
      title: "Directory information",
      description:
        "The header Directory of C:\\... tells you where you are. The footer shows counts of files and directories. This helps you understand the structure.",
      syntax: "dir",
      note: "Check the header and the File(s) / Dir(s) summary",
      examples: ["dir", "dir /a"],
      breakdown: ["Header — current path", "Footer — File(s) and Dir(s) counts"],
    },
    {
      id: "reading-structures",
      title: "Reading directory structures",
      description:
        "Use dir /w for wide format (4 columns) to quickly scan many entries. Combine with navigation (cd) to explore different folders.",
      syntax: "dir /w",
      note: "Wide view condenses the listing; try dir /w after dir /a",
      examples: ["dir /w", "dir /a", "type -h"],
      breakdown: ["dir /w — wide 4-column view", "dir /a — includes hidden"],
    },
  ],
  tasks: [
    { id: "dir-list", label: "dir", test: /^dir$/i, hint: "Try dir to list files" },
    { id: "dir-a", label: "dir /a", test: /^dir\s+\/a$/i, hint: "Try dir /a to see hidden files" },
    { id: "dir-w", label: "dir /w", test: /^dir\s+\/w$/i, hint: "Try dir /w for wide format" },
    { id: "type-secret", label: "type secret.txt", test: /^type\s+(.*[\\/])?secret\.txt$/i, hint: "Find secret.txt (try dir /a in Documents) then type secret.txt" },
  ],
  tryIt: ["dir", "dir /a", "dir /w", "type secret.txt", String.raw`type C:\Users\InTerminal\Documents\secret.txt`],
  tip: "Practice: Find secret.txt somewhere inside the current workspace (hint: it's hidden in Documents). Use cd Documents, dir /a to reveal it, then type secret.txt to read it. Use type -h for help.",
};

export const windowsLessonsMap = {
  1: windowsLesson1,
  2: windowsLesson2,
  3: windowsLesson3,
};

export default windowsLesson1;
