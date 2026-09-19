/* eslint-disable no-unused-vars */
export default function tree(fs, args = []) {
  const showFiles = args.some((arg) => arg.toLowerCase() === "/f");

  const ascii = args.some((arg) => arg.toLowerCase() === "/a");

  const help = args.some((arg) => arg === "/?");

  if (help) {
    return [
      "Graphically displays the folder structure of a drive or path.",
      "",
      "TREE [drive:][path] [/F] [/A]",
      "",
      "  /F   Display the names of the files in each folder.",
      "  /A   Use ASCII instead of extended characters.",
    ];
  }

  const chars = ascii
    ? {
        branch: "+---",
        last: "\\---",
        pipe: "|   ",
        space: "    ",
      }
    : {
        branch: "├── ",
        last: "└── ",
        pipe: "│   ",
        space: "    ",
      };

  const output = [
    "Folder PATH listing",
    "Volume serial number is 1234-ABCD",
    "",
    fs.pwd(),
  ];

  let directoryCount = 0;
  let fileCount = 0;

  function walk(directory, prefix = "") {
    const entries = Object.entries(directory.children || {})
      .map(([name, item]) => ({
        ...item,
        name,
      }))
      .sort((a, b) => {
        if (a.type !== b.type) {
          return a.type === "directory" ? -1 : 1;
        }

        return a.name.localeCompare(b.name);
      });

    entries.forEach((item, index) => {
      if (!showFiles && item.type === "file") {
        return;
      }

      const isLast =
        entries
          .filter((e) => showFiles || e.type === "directory")
          .indexOf(item) ===
        entries.filter((e) => showFiles || e.type === "directory").length - 1;

      output.push(`${prefix}${isLast ? chars.last : chars.branch}${item.name}`);

      if (item.type === "directory") {
        directoryCount++;

        walk(item, prefix + (isLast ? chars.space : chars.pipe));
      } else {
        fileCount++;
      }
    });
  }

  walk(fs.getCurrentDirectory());

  output.push("");

  output.push(
    `${directoryCount} Director${directoryCount === 1 ? "y" : "ies"}, ${fileCount} File${fileCount === 1 ? "" : "s"}`,
  );

  return output;
}
