// ls
import { parseOptions } from "../../systems/linux/utils/optionParser";

// formatSize
const formatSize = (size, human) => {
  if (!human) return String(size).padStart(6);
  if (size < 1024) return `${size}B`.padStart(6);
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)}K`.padStart(6);
  return `${(size / (1024 * 1024)).toFixed(1)}M`.padStart(6);
};

// formatDate
const formatDate = (d) => {
  const date = d ? new Date(d) : new Date();
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit" }).padEnd(6) + date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
};

// formatLong
const formatLong = (item, human) => {
  const perm = item.type === "directory" ? "drwxr-xr-x" : "-rw-r--r--";
  const links = item.type === "directory" ? " 2" : " 1";
  const size = formatSize(item.size || 0, human);
  const date = formatDate(item.modifiedAt || item.createdAt);
  return `${perm}${links} InTerminal InTerminal ${size} ${date} ${item.name}`;
};

export default function ls(fs, args) {
  const valid = new Set(["-l", "-a", "-h", "-R", "-t", "-r", "-S", "-1"]);
  const { options, paths, invalid } = parseOptions(args, valid);

  if (invalid) {
    return [`ls: invalid option -- '${invalid.replace("-", "")}'`, "Try 'ls --help' for more information."];
  }

  const isLong = options.has("-l");
  const showAll = options.has("-a");
  const human = options.has("-h");
  const recursive = options.has("-R");
  const sortTime = options.has("-t");
  const sortSize = options.has("-S");
  const reverse = options.has("-r");
  const onePerLine = options.has("-1");

  const targetPaths = paths.length ? paths : [fs.pwd()];
  const output = [];
  let first = true;

  for (const path of targetPaths) {
    if (!fs.exists(path)) {
      output.push(`ls: cannot access '${path}': No such file or directory`);
      continue;
    }

    if (!fs.isDirectory(path)) {
      const name = path.split("/").pop();
      if (isLong) {
        const node = fs.get(path);
        output.push(formatLong({ ...node, name }, human));
      } else {
        output.push(name);
      }
      continue;
    }

    const showHeader = targetPaths.length > 1 || recursive;
    if (showHeader) {
      if (!first) output.push("");
      output.push(`${path}:`);
      first = false;
    }

    let entries = fs.list(path);

    if (!showAll) {
      entries = entries.filter((e) => !e.name.startsWith("."));
    }

    if (sortTime) {
      entries.sort((a, b) => new Date(b.modifiedAt || b.createdAt) - new Date(a.modifiedAt || a.createdAt));
    } else if (sortSize) {
      entries.sort((a, b) => (b.size || 0) - (a.size || 0));
    }

    if (reverse) {
      entries.reverse();
    }

    if (recursive) {
      const walk = (base, ents) => {
        if (isLong) {
          const total = ents.reduce((s, e) => s + (e.size || 0), 0);
          output.push(`total ${total}`);
          ents.forEach((e) => output.push(formatLong(e, human)));
        } else if (onePerLine) {
          ents.forEach((e) => output.push(e.name));
        } else {
          output.push(ents.map((e) => e.name).join("  "));
        }

        ents.filter((e) => e.type === "directory").forEach((dir) => {
          const subPath = `${base}/${dir.name}`.replace("//", "/");
          const sub = fs.list(subPath).filter((e) => showAll || !e.name.startsWith("."));
          if (sub.length) {
            output.push("");
            output.push(`${subPath}:`);
            let sorted = [...sub];
            if (sortTime) sorted.sort((a, b) => new Date(b.modifiedAt) - new Date(a.modifiedAt));
            else if (sortSize) sorted.sort((a, b) => (b.size || 0) - (a.size || 0));
            if (reverse) sorted.reverse();
            walk(subPath, sorted);
          }
        });
      };
      walk(path, entries);
    } else {
      if (isLong) {
        const total = entries.reduce((s, e) => s + (e.size || 0), 0);
        output.push(`total ${total}`);
        entries.forEach((e) => output.push(formatLong(e, human)));
      } else if (onePerLine) {
        entries.forEach((e) => output.push(e.name));
      } else {
        output.push(entries.map((e) => e.name).join("  "));
      }
    }
  }

  return output;
}
