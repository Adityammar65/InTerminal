export default {
  name: "taskkill",
  description: "Terminates tasks by process id or image name.",
  syntax: "taskkill [options] [process]",
  examples: ["taskkill /im notepad.exe", "taskkill /pid 1234 /f"],
};
