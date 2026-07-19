export default function dir(fs) {
  const items = fs.list();

  console.log("DIR ITEMS:", items);

  return [
    ` Directory of ${fs.pwd()}`,
    "",
    ...items.map((item) =>
      item.type === "directory"
        ? `<DIR>    ${item.name}`
        : `         ${item.name}`,
    ),
  ];
}
