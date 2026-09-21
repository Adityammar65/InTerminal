export default function dir(fs, args = []) {
  const options = {
    recursive: false,
    lowercase: false,
    bare: false,
    wide: false,
    reverse: false,
    sort: "name",
    attributes: null,
    showAll: false,
  };

  for (const arg of args) {
    const value = arg.toLowerCase();

    if (!value.startsWith("/")) {
      return [`File Not Found - ${arg}`];
    }

    switch (true) {
      case value === "/b":
        options.bare = true;
        break;

      case value === "/w":
        options.wide = true;
        break;

      case value === "/l":
        options.lowercase = true;
        break;

      case value === "/s":
        options.recursive = true;
        break;

      case value === "/a":
        options.showAll = true;
        break;

      case value.startsWith("/a:"): {
        const attr = value.substring(3);

        if (!["d", "a", "h", "r", "s"].includes(attr)) {
          return [`Invalid switch - ${arg}`];
        }

        options.attributes = attr;
        break;
      }

      case value.startsWith("/o:"): {
        let sort = value.substring(3);

        if (!sort) {
          return [`Invalid switch - ${arg}`];
        }

        if (sort.startsWith("-")) {
          options.reverse = true;
          sort = sort.substring(1);
        }

        const mapped = mapSort(sort);

        if (!mapped) {
          return [`Invalid switch - ${arg}`];
        }

        options.sort = mapped;
        break;
      }

      default:
        return [`Invalid switch - ${arg}`];
    }
  }

  const items = fs.list(options);

  return render(items, fs.pwd(), options, fs.count());
}

function mapSort(value) {
  switch (value) {
    case "n":
      return "name";

    case "s":
      return "size";

    case "d":
      return "date";

    case "e":
      return "type";

    case "g":
      return "group";

    default:
      return null;
  }
}

function render(items, pwd, options, counts) {
  const output = [];

  output.push(` Directory of ${pwd}`);
  output.push("");

  if (options.wide) {
    let row = [];

    for (const item of items) {
      if (item.type === "header") continue;

      const name = options.lowercase ? item.name.toLowerCase() : item.name;

      row.push(name.padEnd(20));

      if (row.length === 4) {
        output.push(row.join(""));
        row = [];
      }
    }

    if (row.length) {
      output.push(row.join(""));
    }

    output.push("");
    output.push(`${String(counts.files).padStart(10)} File(s)`);
    output.push(`${String(counts.directories).padStart(10)} Dir(s)`);

    return output;
  }

  for (const item of items) {
    if (item.type === "header") {
      output.push("");
      output.push(` Directory of ${item.path}`);
      output.push("");
      continue;
    }

    const name = options.lowercase ? item.name.toLowerCase() : item.name;

    if (options.bare) {
      output.push(name);
      continue;
    }

    if (item.type === "directory") {
      output.push(`<DIR>          ${name}`);
    } else {
      output.push(`${String(item.size).padStart(10)} ${name}`);
    }
  }

  output.push("");
  output.push(`${String(counts.files).padStart(10)} File(s)`);
  output.push(`${String(counts.directories).padStart(10)} Dir(s)`);

  return output;
}
