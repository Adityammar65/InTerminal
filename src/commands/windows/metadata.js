export default function metadata(fs, args) {
  if (args.length < 1) {
    return ["Usage: METADATA <file>"];
  }

  const item = fs.get(args[0]);

  if (!item) {
    return ["The system cannot find the file specified."];
  }

  const attr = item.attributes;

  return [
    `Name         : ${item.name}`,
    `Type         : ${item.type}`,
    `Size         : ${item.size} bytes`,
    `Owner        : ${item.owner}`,
    "",
    "Attributes",
    `  Archive    : ${attr.archive}`,
    `  Directory  : ${attr.directory}`,
    `  Hidden     : ${attr.hidden}`,
    `  Readonly   : ${attr.readonly}`,
    `  System     : ${attr.system}`,
    "",
    `Created      : ${new Date(item.createdAt).toLocaleString()}`,
    `Modified     : ${new Date(item.modifiedAt).toLocaleString()}`,
    `Accessed     : ${new Date(item.accessedAt).toLocaleString()}`,
    "",
    `Streams      : ${item.streams.length}`,
  ];
}
