export default class LinuxVirtualFS {
  // constructor
  constructor(filesystem, options = {}) {
    this.root = structuredClone(filesystem);
    this.homePath = options.homePath || "/home/InTerminal";
    this.currentPath = this.homePath;
    this.current = this.resolvePath(this.currentPath);
    if (!this.current) {
      this.currentPath = "/";
      this.current = this.root;
    }
  }

  // getChildren
  getChildren(node) {
    return Array.isArray(node?.children) ? node.children : [];
  }

  // findChild
  findChild(directory, name) {
    if (!directory || directory.type !== "directory") {
      return null;
    }
    return this.getChildren(directory).find(
      (child) => child.name === name,
    );
  }

  // normalizePath
  normalizePath(path) {
    if (!path || path === "~") {
      return this.homePath;
    }
    path = path.replace(/\\/g, "/");
    if (path.startsWith("~/")) {
      path = `${this.homePath}/${path.slice(2)}`;
    }
    const absolute = path.startsWith("/");
    const parts = absolute
      ? []
      : this.currentPath.split("/").filter(Boolean);
    for (const part of path.split("/")) {
      if (!part || part === ".") {
        continue;
      }
      if (part === "..") {
        if (parts.length > 0) {
          parts.pop();
        }
        continue;
      }
      parts.push(part);
    }
    return `/${parts.join("/")}`;
  }

  // resolvePath
  resolvePath(path) {
    const normalized = this.normalizePath(path);
    if (normalized === "/") {
      return this.root;
    }
    const parts = normalized.split("/").filter(Boolean);
    let node = this.root;
    for (const part of parts) {
      node = this.findChild(node, part);
      if (!node) {
        return null;
      }
    }
    return node;
  }

  // resolveParent
  resolveParent(path) {
    const normalized = this.normalizePath(path);
    if (normalized === "/") {
      return null;
    }
    const parts = normalized.split("/").filter(Boolean);
    const name = parts.pop();
    const parentPath = parts.length ? `/${parts.join("/")}` : "/";
    const parent = this.resolvePath(parentPath);
    if (!parent || parent.type !== "directory") {
      return null;
    }
    return {
      parent,
      name,
      path: normalized,
    };
  }

  // pwd
  pwd() {
    return this.currentPath;
  }

  // changeDirectory
  changeDirectory(path) {
    const normalized = this.normalizePath(path);
    const target = this.resolvePath(normalized);
    if (!target) {
      return {
        success: false,
        reason: "notfound",
      };
    }
    if (target.type !== "directory") {
      return {
        success: false,
        reason: "notdirectory",
      };
    }
    this.currentPath = normalized;
    this.current = target;
    return {
      success: true,
    };
  }

  // getCurrentDirectory
  getCurrentDirectory() {
    return this.current;
  }

  // exists
  exists(path) {
    return this.resolvePath(path) !== null;
  }

  // isFile
  isFile(path) {
    return this.resolvePath(path)?.type === "file";
  }

  // isDirectory
  isDirectory(path) {
    return this.resolvePath(path)?.type === "directory";
  }

  // get
  get(path) {
    return this.resolvePath(path);
  }

  // list
  list(path = this.currentPath) {
    const directory = this.resolvePath(path);
    if (!directory || directory.type !== "directory") {
      return [];
    }
    return [...this.getChildren(directory)].sort((a, b) => {
      if (a.type !== b.type) {
        return a.type === "directory" ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
  }

  // createFile
  createFile(path, content = "") {
    const result = this.resolveParent(path);
    if (!result) {
      return false;
    }
    const { parent, name } = result;
    if (this.findChild(parent, name)) {
      return false;
    }
    const now = new Date();
    parent.children.push({
      name,
      type: "file",
      content,
      size: content.length,
      createdAt: now,
      modifiedAt: now,
      accessedAt: now,
      readonly: false,
    });
    parent.modifiedAt = now;
    return true;
  }

  // readFile
  readFile(path) {
    const file = this.resolvePath(path);
    if (!file || file.type !== "file") {
      return null;
    }
    file.accessedAt = new Date();
    return file.content || "";
  }

  // writeFile
  writeFile(path, content) {
    const file = this.resolvePath(path);
    if (!file || file.type !== "file") {
      return false;
    }
    if (file.readonly) {
      return false;
    }
    file.content = content;
    file.size = content.length;
    file.modifiedAt = new Date();
    return true;
  }

  // mkdir
  mkdir(path) {
    const result = this.resolveParent(path);
    if (!result) {
      return false;
    }
    const { parent, name } = result;
    if (this.findChild(parent, name)) {
      return false;
    }
    const now = new Date();
    parent.children.push({
      name,
      type: "directory",
      children: [],
      createdAt: now,
      modifiedAt: now,
      accessedAt: now,
    });
    parent.modifiedAt = now;
    return true;
  }

  // delete
  delete(path) {
    const result = this.resolveParent(path);
    if (!result) {
      return false;
    }
    const { parent, name } = result;
    const index = parent.children.findIndex(
      (child) => child.name === name,
    );
    if (index === -1) {
      return false;
    }
    const item = parent.children[index];
    if (item.type === "directory") {
      return false;
    }
    parent.children.splice(index, 1);
    parent.modifiedAt = new Date();
    return true;
  }

  // deleteRecursive
  deleteRecursive(path) {
    const result = this.resolveParent(path);
    if (!result) {
      return false;
    }
    const { parent, name } = result;
    const index = parent.children.findIndex(
      (child) => child.name === name,
    );
    if (index === -1) {
      return false;
    }
    parent.children.splice(index, 1);
    parent.modifiedAt = new Date();
    return true;
  }

  // rmdir
  rmdir(path) {
    const result = this.resolveParent(path);
    if (!result) {
      return {
        success: false,
        reason: "notfound",
      };
    }
    const { parent, name } = result;
    const index = parent.children.findIndex(
      (child) => child.name === name,
    );
    if (index === -1) {
      return {
        success: false,
        reason: "notfound",
      };
    }
    const directory = parent.children[index];
    if (directory.type !== "directory") {
      return {
        success: false,
        reason: "notdirectory",
      };
    }
    if (directory.children.length > 0) {
      return {
        success: false,
        reason: "notempty",
      };
    }
    parent.children.splice(index, 1);
    parent.modifiedAt = new Date();
    return {
      success: true,
    };
  }

  // rename
  rename(path, newName) {
    const result = this.resolveParent(path);
    if (!result || !newName) {
      return false;
    }
    const { parent, name } = result;
    const item = this.findChild(parent, name);
    if (!item || this.findChild(parent, newName)) {
      return false;
    }
    item.name = newName;
    item.modifiedAt = new Date();
    return true;
  }

  // copy
  copy(source, destination) {
    const sourceNode = this.resolvePath(source);
    if (!sourceNode) {
      return false;
    }
    const result = this.resolveParent(destination);
    if (!result) {
      return false;
    }
    const { parent, name } = result;
    if (this.findChild(parent, name)) {
      return false;
    }
    const clone = structuredClone(sourceNode);
    const now = new Date();
    clone.name = name;
    clone.createdAt = now;
    clone.modifiedAt = now;
    clone.accessedAt = now;
    parent.children.push(clone);
    parent.modifiedAt = now;
    return true;
  }

  // move
  move(source, destination) {
    const sourceResult = this.resolveParent(source);
    if (!sourceResult) {
      return false;
    }
    const sourceNode = this.resolvePath(source);
    if (!sourceNode) {
      return false;
    }
    const destinationResult = this.resolveParent(destination);
    if (!destinationResult) {
      return false;
    }
    const { parent: destinationParent, name: destinationName } =
      destinationResult;
    if (this.findChild(destinationParent, destinationName)) {
      return false;
    }
    const sourceIndex = sourceResult.parent.children.findIndex(
      (child) => child.name === sourceResult.name,
    );
    if (sourceIndex === -1) {
      return false;
    }
    sourceNode.name = destinationName;
    sourceNode.modifiedAt = new Date();
    sourceResult.parent.children.splice(sourceIndex, 1);
    destinationParent.children.push(sourceNode);
    sourceResult.parent.modifiedAt = new Date();
    destinationParent.modifiedAt = new Date();
    return true;
  }

  // count
  count(node = this.root) {
    let files = 0;
    let directories = 0;
    // walk
    const walk = (current) => {
      for (const child of this.getChildren(current)) {
        if (child.type === "directory") {
          directories++;
          walk(child);
        } else {
          files++;
        }
      }
    };
    walk(node);
    return {
      files,
      directories,
    };
  }
}
