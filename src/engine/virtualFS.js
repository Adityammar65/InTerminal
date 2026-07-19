export default class VirtualFS {
  constructor(filesystem) {
    this.root = structuredClone(filesystem);

    this.current = this.root;

    this.path = [];
  }

  pwd() {
    if (this.path.length === 0) {
      return "C:\\";
    }

    return `C:\\${this.path.join("\\")}`;
  }

  list() {
    return Object.entries(this.current.children || {}).map(([name, item]) => ({
      name,
      type: item.type,
      ...item,
    }));
  }

  changeDirectory(path) {
    path = path.trim();

    if (path === "") {
      this.current = this.root;
      this.path = [];
      return true;
    }

    if (path === "\\") {
      this.current = this.root;
      this.path = [];
      return true;
    }

    if (path === "..") {
      if (this.path.length === 0) {
        return true;
      }

      this.path.pop();

      this.current = this.root;

      for (const folder of this.path) {
        this.current = this.current.children[folder];
      }

      return true;
    }

    const target = this.current.children?.[path];

    if (!target || target.type !== "directory") {
      return false;
    }

    this.current = target;
    this.path.push(path);

    return true;
  }

  mkdir(name) {
    if (!this.current.children) {
      this.current.children = {};
    }

    if (this.current.children[name]) {
      return false;
    }

    this.current.children[name] = {
      type: "directory",
      children: {},
    };

    return true;
  }

  delete(name) {
    if (!this.current.children?.[name]) {
      return false;
    }

    delete this.current.children[name];

    return true;
  }

  rename(oldName, newName) {
    if (!this.current.children?.[oldName]) {
      return false;
    }

    if (this.current.children[newName]) {
      return false;
    }

    this.current.children[newName] = this.current.children[oldName];
    delete this.current.children[oldName];

    return true;
  }

  copy(source, destination) {
    const item = this.current.children?.[source];

    if (!item) {
      return false;
    }

    this.current.children[destination] = structuredClone(item);

    return true;
  }

  move(source, destination) {
    if (!this.copy(source, destination)) {
      return false;
    }

    delete this.current.children[source];

    return true;
  }
}
