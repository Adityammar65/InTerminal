import commands from "../../../commands/windows";
import docs from "../../../data/docs/windows";

// formatHelp
const formatHelp = (doc) => {
  const lines = [
    "------------------------------------------------",
    "",
    doc.name.toUpperCase(),
    "",
    doc.description,
    "",
    "Syntax",
    "",
    doc.syntax,
    "",
  ];

  if (doc.options?.length) {
    lines.push("Options", "");

    doc.options.forEach((option) => {
      lines.push(`${option.flag}      ${option.description}`, "");
    });
  }

  if (doc.examples?.length) {
    lines.push("Examples", "");

    doc.examples.forEach((example) => {
      lines.push(example, "");
    });
  }

  lines.push("------------------------------------------------");

  return lines;
};

// isHelpRequest
const isHelpRequest = (parts) => {
  if (parts.length < 2) {
    return false;
  }

  const last = parts[parts.length - 1];

  return last === "?" || last === "--help" || last === "-h";
};

export default class WindowsExecutor {
  // constructor
  constructor(fs) {
    this.fs = fs;
  }

  // execute
  execute(input) {
    if (!input.trim()) {
      return [];
    }

    const parts = input.trim().split(/\s+/);
    const commandName = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (isHelpRequest(parts)) {
      const doc = docs[commandName];

      if (!doc) {
        return [`No help available for command '${commandName}'.`];
      }

      return formatHelp(doc);
    }

    const command = commands[commandName];

    if (!command) {
      return [`'${commandName}' is not recognized as an internal or external command,`];
    }

    return command(this.fs, args);
  }
}
