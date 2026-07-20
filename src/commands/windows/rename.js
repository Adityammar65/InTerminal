export default function rename(fs, args) {
  if (args.length < 2) {
    return [
      "The syntax of the command is incorrect.",
      "",
      "Usage: REN <oldname> <newname>",
    ];
  }

  const [oldName, newName] = args;

  if (!fs.rename(oldName, newName)) {
    return ["The system cannot find the file specified."];
  }

  return [];
}
