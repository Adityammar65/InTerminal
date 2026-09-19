// open
import { parseOptions } from "../../systems/macos/utils/optionParser";

export default function open(fs, args) {
  const valid = new Set(["-a", "-e", "-n", "-g"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`open: invalid option -- '${invalid.replace("-", "")}'`, "Try 'open --help' for more information."];
  }

  if (paths.length === 0) {
    return ["open: missing file operand", "Usage: open [file|path]"];
  }

  const output = [];

  for (const path of paths) {
    if (!fs.exists(path)) {
      output.push(`open: ${path}: No such file or directory`);
      continue;
    }

    const item = fs.get(path);
    if (!item) {
      output.push(`open: ${path}: No such file or directory`);
      continue;
    }

    if (options.has("-a")) {
      output.push(`Opening ${path} with default application...`);
    } else if (options.has("-e")) {
      output.push(`Opening ${path} with TextEdit...`);
    } else {
      output.push(`Opening ${path}...`);
    }
  }

  return output;
}
