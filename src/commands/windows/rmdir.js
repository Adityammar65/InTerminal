export default function rmdir(fs, args) {
  if (!args.length) {
    return [
      "The syntax of the command is incorrect.",
      "",
      "Usage: RMDIR <directory>",
    ];
  }

  const result = fs.rmdir(args[0]);

  switch (result.reason) {
    case "notfound":
      return ["The system cannot find the file specified."];

    case "notdirectory":
      return ["The directory name is invalid."];

    case "notempty":
      return ["The directory is not empty."];

    default:
      return [];
  }
}
