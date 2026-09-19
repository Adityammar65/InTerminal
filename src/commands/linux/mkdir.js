/* eslint-disable no-unused-vars */
// mkdir
import { parseOptions } from "../../systems/linux/utils/optionParser";

export default function mkdir(fs, args) {
  const valid = new Set(["-p", "-v", "-m"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`mkdir: invalid option -- '${invalid.replace("-", "")}'`, "Try 'mkdir --help' for more information."];
  }

  if (paths.length === 0) {
    return ["mkdir: missing operand"];
  }

  const parents = options.has("-p");
  const verbose = options.has("-v");
  const output = [];

  for (const path of paths) {
    if (fs.exists(path)) {
      output.push(`mkdir: cannot create directory '${path}': File exists`);
      continue;
    }

    if (parents) {
      const parts = path.split("/").filter(Boolean);
      const isAbsolute = path.startsWith("/");
      let cur = isAbsolute ? "/" : fs.pwd();
      let created = false;
      for (let i = 0; i < parts.length; i++) {
        const sub = (isAbsolute ? "/" : "") + parts.slice(0, i + 1).join("/");
        const normalized = isAbsolute ? `/${parts.slice(0, i + 1).join("/")}` : `${cur}/${parts[i]}`.replace("//", "/");
        // try incremental mkdir using parent resolution
        if (!fs.exists(normalized)) {
          if (!fs.mkdir(normalized)) {
            // fallback: try relative
            if (!fs.mkdir(parts[i])) {
              output.push(`mkdir: cannot create directory '${path}': No such file or directory`);
              break;
            }
          }
          created = true;
          if (verbose) output.push(`mkdir: created directory '${normalized}'`);
        }
        if (i === parts.length - 1 && created && !verbose) {
          // success, no verbose
        }
      }
      if (created) continue;
      // if already handled, continue
      if (output.length && output[output.length - 1].includes(path)) continue;
    }

    if (!fs.mkdir(path)) {
      output.push(`mkdir: cannot create directory '${path}': No such file or directory`);
    } else if (verbose) {
      output.push(`mkdir: created directory '${path}'`);
    }
  }

  return output;
}
