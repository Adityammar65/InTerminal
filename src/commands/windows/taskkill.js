export default function taskkill(fs, args = []) {
  if (args.length === 0) {
    return [
      "ERROR: The syntax of this command is:",
      "",
      "TASKKILL [/PID processid | /IM imagename]",
    ];
  }

  const option = args[0].toLowerCase();

  if (option === "/im") {
    if (!args[1]) {
      return ["ERROR: No image name specified."];
    }

    return [
      `SUCCESS: The process "${args[1]}" with PID 1234 has been terminated.`,
    ];
  }

  if (option === "/pid") {
    if (!args[1]) {
      return ["ERROR: No PID specified."];
    }

    return [`SUCCESS: The process with PID ${args[1]} has been terminated.`];
  }

  return [
    "ERROR: Invalid syntax.",
    "Usage: TASKKILL [/PID processid | /IM imagename]",
  ];
}
