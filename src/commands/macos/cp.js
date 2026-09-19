// cp
import { parseOptions } from "../../systems/macos/utils/optionParser";

export default function cp(fs, args) {
  const valid = new Set(["-r", "-R", "-v", "-f", "-i", "-n", "-u"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`cp: invalid option -- '${invalid.replace("-", "")}'`, "Try 'cp --help' for more information."];
  }

  if (paths.length < 2) {
    if (paths.length === 0) return ["cp: missing file operand"];
    return [`cp: missing destination file operand after '${paths[0]}'`];
  }

  const verbose = options.has("-v");
  const noClobber = options.has("-n");
  const force = options.has("-f");
  const interactive = options.has("-i");
  const recursive = options.has("-r") || options.has("-R");
  const output = [];
  const dest = paths[paths.length - 1];
  const sources = paths.slice(0, -1);

  // if multiple sources, dest must be directory
  if (sources.length > 1 && !fs.isDirectory(dest)) {
    return [`cp: target '${dest}' is not a directory`];
  }

  for (const src of sources) {
    if (!fs.exists(src)) {
      output.push(`cp: cannot stat '${src}': No such file or directory`);
      continue;
    }

    const srcNode = fs.get(src);
    if (srcNode.type === "directory" && !recursive) {
      output.push(`cp: -r not specified; omitting directory '${src}'`);
      continue;
    }

    const targetPath = fs.isDirectory(dest) ? `${dest}/${src.split("/").pop()}` : dest;

    if (fs.exists(targetPath)) {
      if (noClobber) continue;
      if (interactive) {
        output.push(`cp: overwrite '${targetPath}'? (simulated yes)`);
      }
      if (!force && !interactive) {
        // allow overwrite
      }
    }

    const ok = fs.copy(src, targetPath);
    if (!ok) {
      output.push(`cp: cannot copy '${src}' to '${targetPath}': No such file or directory`);
    } else if (verbose) {
      output.push(`'${src}' -> '${targetPath}'`);
    }
  }

  return output;
}
