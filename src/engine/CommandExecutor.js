import commands from "../commands/windows";
import docs from "../data/docs/windows";

const formatHelp = (doc) => {
  const lines = ["------------------------------------------------", "", doc.name.toUpperCase(), "", doc.description, "", "Syntax", "", doc.syntax, ""];

  if (doc.options && doc.options.length > 0) {
    lines.push("Options", "");
    doc.options.forEach((option) => {
      lines.push(`${option.flag}      ${option.description}`, "");
    });
  }

  if (doc.examples && doc.examples.length > 0) {
    lines.push("Examples", "");
    doc.examples.forEach((example) => {
      lines.push(example, "");
    });
  }

  lines.push("------------------------------------------------");
  return lines;
};

const isHelpRequest = (parts) => {
  if (parts.length < 2) return false;
  const last = parts[parts.length - 1];
  return last === "?" || last === "/?";
};

export default class CommandExecutor {
  constructor(fs) {
    this.fs = fs;
  }

  execute(input) {
    if (!input.trim()) return [];

    const parts = input.trim().split(/\s+/);
    const commandName = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (isHelpRequest(parts)) {
      const doc = docs[commandName];
      if (!doc) {
        return [`No help available for this command.`];
      }
      return formatHelp(doc);
    }

    const command = commands[commandName];
    if (!command) {
      return [`'${commandName}' is not recognized.`];
    }

    return command(this.fs, args);
  }
}
