// rm
import { parseOptions } from "../../systems/macos/utils/optionParser";

export default function rm(fs, args) {
  const valid = new Set(["-r", "-R", "-f", "-i", "-v"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`rm: invalid option -- '${invalid.replace("-", "")}'`, "Try 'rm --help' for more information."];
  }

  if (paths.length === 0) {
    return ["rm: missing operand"];
  }

  const recursive = options.has("-r") || options.has("-R");
  const force = options.has("-f");
  const verbose = options.has("-v");
  const interactive = options.has("-i");
  const output = [];

  for (const path of paths) {
    const item = fs.get(path);

    if (!item) {
      if (!force) output.push(`rm: cannot remove '${path}': No such file or directory`);
      continue;
    }

    if (item.type === "directory") {
      if (!recursive) {
        output.push(`rm: cannot remove '${path}': Is a directory`);
        continue;
      }
      if (interactive) output.push(`rm: remove directory '${path}'? (simulated yes)`);
      const ok = fs.deleteRecursive(path);
      if (!ok && !force) output.push(`rm: cannot remove '${path}': No such file or directory`);
      else if (verbose) output.push(`removed directory '${path}'`);
      continue;
    }

    if (interactive) output.push(`rm: remove regular file '${path}'? (simulated yes)`);
    const ok = fs.delete(path);
    if (!ok && !force) output.push(`rm: cannot remove '${path}': No such file or directory`);
    else if (verbose) output.push(`removed '${path}'`);
  }

  return output;
}
