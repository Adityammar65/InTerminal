// cat
import { parseOptions } from "../../systems/macos/utils/optionParser";

export default function cat(fs, args) {
  const valid = new Set(["-n", "-b", "-E", "-A"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`cat: invalid option -- '${invalid.replace("-", "")}'`, "Try 'cat --help' for more information."];
  }

  if (paths.length === 0) {
    return ["cat: missing operand"];
  }

  const numberAll = options.has("-n");
  const numberNonBlank = options.has("-b");
  const showEnds = options.has("-E") || options.has("-A");
  const showAll = options.has("-A");

  const output = [];

  for (const path of paths) {
    const item = fs.get(path);

    if (!item) {
      output.push(`cat: ${path}: No such file or directory`);
      continue;
    }

    if (item.type === "directory") {
      output.push(`cat: ${path}: Is a directory`);
      continue;
    }

    const content = fs.readFile(path) || "";
    const lines = content.split("\n");

    lines.forEach((line, idx) => {
      let out = line;
      if (showAll) out = out.replace(/\t/g, "^I");
      if (showEnds) out += "$";
      if (numberAll) {
        output.push(`${String(idx + 1).padStart(6)}\t${out}`);
      } else if (numberNonBlank) {
        if (line.trim() === "") {
          output.push(out);
        } else {
          output.push(`${String(idx + 1).padStart(6)}\t${out}`);
        }
      } else {
        output.push(out);
      }
    });
  }

  return output;
}
