const dir = {
  name: "dir",
  description: "Displays a list of files and directories.",
  syntax: "dir [options] [path]",
  options: [
    { flag: "/a", description: "Display files with specified attributes." },
    { flag: "/b", description: "Use bare format." },
    { flag: "/l", description: "Use lowercase." },
    { flag: "/o", description: "Sort output." },
    { flag: "/s", description: "Display all subdirectories." },
    { flag: "/w", description: "Use wide format." },
  ],
  examples: ["dir", "dir /s", "dir /b", "dir /o:n"],
};

export default dir;
