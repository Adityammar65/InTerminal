const COMMANDS = new Set([
  // Windows
  "dir",
  "cd",
  "cls",
  "copy",
  "move",
  "mkdir",
  "rmdir",
  "del",
  "rename",
  "type",
  "echo",
  "tree",
  "hostname",
  "ipconfig",
  "ping",
  "help",
  "whoami",
  "date",
  "time",
  "color",
  "ver",
  "exit",
  "shutdown",
  "reboot",
  "systeminfo",
  "tasklist",
  "taskkill",
  "metadata",
  // Linux
  "cat",
  "ls",
  "pwd",
  "touch",
  "rm",
  "cp",
  "mv",
  "clear",
]);

const RE_SPACE = /^\s+$/;
const RE_OPTION = /^(\/|-)[A-Za-z0-9:]+$/;
const RE_STRING = /^".*"$/;
const RE_NUMBER = /^\d+$/;
const RE_IP = /^\d{1,3}(\.\d{1,3}){3}$/;
const RE_WIN_PATH = /^[A-Za-z]:\\/;
const RE_HOSTNAME = /^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const RE_SPLIT = /"[^"]*"|\S+|\s+/g;

// tokenize
export default function tokenize(input = "") {
  if (!input) return [];

  const parts = input.match(RE_SPLIT) || [];

  return parts.map((part, index) => {
    if (RE_SPACE.test(part)) {
      return {
        type: "space",
        value: part,
      };
    }

    if (index === 0) {
      return {
        type: COMMANDS.has(part.toLowerCase()) ? "command" : "unknown",
        value: part,
      };
    }

    if (RE_OPTION.test(part)) {
      return {
        type: "option",
        value: part,
      };
    }

    if (RE_STRING.test(part)) {
      return {
        type: "string",
        value: part,
      };
    }

    if (RE_NUMBER.test(part)) {
      return {
        type: "number",
        value: part,
      };
    }

    if (RE_IP.test(part)) {
      return {
        type: "ip",
        value: part,
      };
    }

    if (RE_WIN_PATH.test(part) || part.includes("\\")) {
      return {
        type: "path",
        value: part,
      };
    }

    if (RE_HOSTNAME.test(part)) {
      return {
        type: "hostname",
        value: part,
      };
    }

    return {
      type: "text",
      value: part,
    };
  });
}
