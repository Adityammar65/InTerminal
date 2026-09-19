/* eslint-disable no-unused-vars */
// mv
import { parseOptions } from "../../systems/linux/utils/optionParser";

export default function mv(fs, args) {
  const valid = new Set(["-i", "-f", "-n", "-v"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`mv: invalid option -- '${invalid.replace("-", "")}'`, "Try 'mv --help' for more information."];
  }

  if (paths.length < 2) {
    if (paths.length === 0) return ["mv: missing file operand"];
    return [`mv: missing destination file operand after '${paths[0]}'`];
  }

  const verbose = options.has("-v");
  const noClobber = options.has("-n");
  const force = options.has("-f");
  const interactive = options.has("-i");
  const dest = paths[paths.length - 1];
  const sources = paths.slice(0, -1);
  const output = [];

  if (sources.length > 1 && !fs.isDirectory(dest)) {
    return [`mv: target '${dest}' is not a directory`];
  }

  for (const src of sources) {
    if (!fs.exists(src)) {
      output.push(`mv: cannot stat '${src}': No such file or directory`);
      continue;
    }

    const targetPath = fs.isDirectory(dest) ? `${dest}/${src.split("/").pop()}` : dest;

    if (fs.exists(targetPath)) {
      if (noClobber) continue;
      if (interactive) output.push(`mv: overwrite '${targetPath}'? (simulated yes)`);
    }

    const ok = fs.move(src, targetPath);
    if (!ok) {
      output.push(`mv: cannot move '${src}' to '${targetPath}': No such file or directory`);
    } else if (verbose) {
      output.push(`renamed '${src}' -> '${targetPath}'`);
    }
  }

  return output;
}
