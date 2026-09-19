/* eslint-disable no-unused-vars */
// tree
import { parseOptions } from "../../systems/linux/utils/optionParser";

export default function tree(fs, args) {
  const valid = new Set(["-a", "-d", "-L"]);
  // handle -L with value: -L 2 form
  const rawOptions = new Set(["-a", "-d", "-L"]);
  // custom parse for -L level
  const argsCopy = [...args];
  let level = null;
  const filtered = [];
  for (let i = 0; i < argsCopy.length; i++) {
    if (argsCopy[i] === "-L" && i + 1 < argsCopy.length) {
      level = parseInt(argsCopy[i + 1], 10);
      i++;
      filtered.push("-L");
    } else if (argsCopy[i].startsWith("-L")) {
      const v = argsCopy[i].slice(2);
      if (v) {
        level = parseInt(v, 10);
        filtered.push("-L");
      } else {
        filtered.push(argsCopy[i]);
      }
    } else {
      filtered.push(argsCopy[i]);
    }
  }

  const { options, paths, invalid } = parseOptions(filtered, rawOptions);

  if (invalid) {
    return [`tree: invalid option -- '${invalid.replace("-", "")}'`, "Try 'tree --help' for more information."];
  }

  const showAll = options.has("-a");
  const dirsOnly = options.has("-d");
  const maxDepth = level !== null ? level : Infinity;
  const target = paths[0] || fs.pwd();

  if (!fs.exists(target)) {
    return [`tree: ${target}: No such file or directory`];
  }

  if (!fs.isDirectory(target)) {
    return [`tree: ${target} is not a directory`];
  }

  const output = [target];

  // walk
  const walk = (base, prefix = "", depth = 0) => {
    if (depth >= maxDepth) return;
    let entries = fs.list(base).filter((e) => showAll || !e.name.startsWith("."));
    if (dirsOnly) entries = entries.filter((e) => e.type === "directory");

    entries.forEach((item, idx) => {
      const isLast = idx === entries.length - 1;
      const branch = isLast ? "└── " : "├── ";
      output.push(`${prefix}${branch}${item.name}`);
      if (item.type === "directory") {
        const subPath = `${base}/${item.name}`.replace("//", "/");
        const nextPrefix = prefix + (isLast ? "    " : "│   ");
        walk(subPath, nextPrefix, depth + 1);
      }
    });
  };

  walk(target);

  const count = fs.count(fs.get(target));
  output.push("");
  output.push(`${count.directories} directories, ${count.files} files`);

  return output;
}
