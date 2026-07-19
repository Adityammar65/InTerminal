import commands from "../commands/windows";

export default class CommandExecutor {
  constructor(fs) {
    this.fs = fs;
  }

  execute(input) {
    if (!input.trim()) return [];

    const parts = input.trim().split(/\s+/);

    const commandName = parts[0].toLowerCase();
    const args = parts.slice(1);

    const command = commands[commandName];

    if (!command) {
      return [`'${commandName}' is not recognized.`];
    }

    return command(this.fs, args);
  }
}
