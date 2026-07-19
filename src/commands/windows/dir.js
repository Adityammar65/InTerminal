export default function dir(fs, args = []) {
  const options = {
    recursive: false,
    lowercase: false,
    bare: false,
    wide: false,
    reverse: false,
    sort: "name",
    attributes: null,
  };

  for (const arg of args) {
    const value = arg.toLowerCase();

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

      case value.startsWith("/a:"):
        options.attributes = value.substring(3);
        break;

      case value.startsWith("/o:"): {
        const sort = value.substring(3);

        if (sort.startsWith("-")) {
          options.reverse = true;
          options.sort = mapSort(sort.substring(1));
        } else {
          options.sort = mapSort(sort);
        }

        break;
      }

      default:
        break;
    }
  }

  const items = fs.list(options);

  return render(items, fs.pwd(), options);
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

    default:
      return "name";
  }
}

function render(items, pwd, options) {
  console.log(items);
  const output = [];

  output.push(` Directory of ${pwd}`);
  output.push("");

  if (options.wide) {
    let row = [];

    for (const item of items) {
      if (item.type === "header") {
        continue;
      }

      row.push(item.name.padEnd(20));

      if (row.length === 4) {
        output.push(row.join(""));
        row = [];
      }
    }

    if (row.length) {
      output.push(row.join(""));
    }

    return output;
  }

  for (const item of items) {
    if (item.type === "header") {
      output.push("");
      output.push(` Directory of ${item.path}`);
      output.push("");
      continue;
    }

    if (options.bare) {
      output.push(item.name);
      continue;
    }

    if (item.type === "directory") {
      output.push(`<DIR>    ${item.name}`);
    } else {
      output.push(`${String(item.size).padStart(10)} ${item.name}`);
    }
  }

  return output;
}
