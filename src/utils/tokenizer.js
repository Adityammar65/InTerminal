const COMMANDS = new Set([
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
]);

export default function tokenize(input = "") {
  if (!input) return [];

  const parts = input.match(/"[^"]*"|\S+|\s+/g) || [];

  return parts.map((part, index) => {
    if (/^\s+$/.test(part)) {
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

    // Option (/s, /b, -t)
    if (/^(\/|-)[A-Za-z0-9:]+$/.test(part)) {
      return {
        type: "option",
        value: part,
      };
    }

    // String
    if (/^".*"$/.test(part)) {
      return {
        type: "string",
        value: part,
      };
    }

    // Numbers
    if (/^\d+$/.test(part)) {
      return {
        type: "number",
        value: part,
      };
    }

    // IPv4
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(part)) {
      return {
        type: "ip",
        value: part,
      };
    }

    // Windows Path
    if (/^[A-Za-z]:\\/.test(part) || part.includes("\\")) {
      return {
        type: "path",
        value: part,
      };
    }

    // Hostname / domain
    if (/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(part)) {
      return {
        type: "hostname",
        value: part,
      };
    }

    // Default
    return {
      type: "text",
      value: part,
    };
  });
}
