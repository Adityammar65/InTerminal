// touch
import { parseOptions } from "../../systems/macos/utils/optionParser";

export default function touch(fs, args) {
  const valid = new Set(["-c", "-a", "-m", "-v"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`touch: invalid option -- '${invalid.replace("-", "")}'`, "Try 'touch --help' for more information."];
  }

  if (paths.length === 0) {
    return ["touch: missing file operand"];
  }

  const noCreate = options.has("-c");
  const updateAccess = options.has("-a");
  const updateMod = options.has("-m");
  const verbose = options.has("-v");
  const output = [];

  for (const path of paths) {
    const existing = fs.get(path);

    if (existing) {
      const now = new Date();
      if (updateAccess || (!updateAccess && !updateMod)) existing.accessedAt = now;
      if (updateMod || (!updateAccess && !updateMod)) existing.modifiedAt = now;
      continue;
    }

    if (noCreate) continue;

    if (!fs.createFile(path)) {
      output.push(`touch: cannot touch '${path}': No such file or directory`);
    } else if (verbose) {
      output.push(`touch: created file '${path}'`);
    }
  }

  return output;
}
