import { FaWindows, FaApple } from "react-icons/fa";
import { FcLinux } from "react-icons/fc";

export const terminals = [
  {
    id: "linux",
    name: "Linux Bash",
    icon: FcLinux,
    description:
      "Master the fundamentals of the Linux command line, including navigation, file management, and shell commands.",
    prompt: "InTerminal@linux:~$",
    color: "text-green-500",
  },
  {
    id: "windows",
    name: "Windows CMD",
    icon: FaWindows,
    description:
      "Learn essential Windows Command Prompt operations through interactive practice and guided exercises.",
    prompt: "C:\\Users\\InTerminal>",
    color: "text-sky-500",
  },
  {
    id: "macos",
    name: "macOS Terminal",
    icon: FaApple,
    description:
      "Explore Unix-based terminal commands and workflows commonly used on macOS.",
    prompt: "InTerminal@mac ~ %",
    color: "text-zinc-100",
  },
];
