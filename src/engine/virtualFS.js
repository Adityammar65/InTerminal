export default class VirtualFS {
  constructor(filesystem) {
    this.root = structuredClone(filesystem);

    this.current = this.root;

    this.path = [];

    this.changeDirectory("/Users/InTerminal");

    this.defaultOwner = "InTerminal";
  }

  createMetadata(type, size = 0) {
    const now = new Date();

    return {
      type,

      size,

      owner: this.defaultOwner,

      attributes: {
        archive: type === "file",
        directory: type === "directory",
        hidden: false,
        system: false,
        readonly: false,
      },

      createdAt: now,
      modifiedAt: now,
      accessedAt: now,

      streams: [],
    };
  }

  touch(item) {
    item.accessedAt = new Date();
  }

  update(item) {
    item.modifiedAt = new Date();
  }

  getCurrentDirectory() {
    return this.current;
  }

  exists(name) {
    return Object.keys(this.current.children || {}).some(
      (key) => key.toLowerCase() === name.toLowerCase(),
    );
  }

  get(name) {
    const key = Object.keys(this.current.children || {}).find(
      (k) => k.toLowerCase() === name.toLowerCase(),
    );

    if (!key) return null;

    const item = this.current.children[key];

    this.touch(item);

    return item;
  }

  list(options = {}) {
    const {
      recursive = false,
      lowercase = false,
      bare = false,
      wide = false,
      sort = "name",
      reverse = false,
      attributes = null,
    } = options;

    const output = [];

    const walk = (directory, path) => {
      let entries = Object.entries(directory.children || {}).map(
        ([name, item]) => ({
          name,
          ...item,
        }),
      );

      if (attributes) {
        entries = entries.filter((item) => {
          switch (attributes.toLowerCase()) {
            case "d":
              return item.type === "directory";

            case "h":
              return item.attributes?.hidden;

            case "s":
              return item.attributes?.system;

            case "r":
              return item.attributes?.readonly;

            case "a":
              return item.attributes?.archive;

            default:
              return true;
          }
        });
      }

      entries.sort((a, b) => {
        if (a.type !== b.type) {
          return a.type === "directory" ? -1 : 1;
        }

        switch (sort) {
          case "size":
            return a.size - b.size;

          case "date":
            return (
              new Date(a.modifiedAt).getTime() -
              new Date(b.modifiedAt).getTime()
            );

          case "type":
            return a.name.localeCompare(b.name);

          case "name":
          default:
            return a.name.localeCompare(b.name);
        }
      });

      if (reverse) {
        entries.reverse();
      }

      if (recursive) {
        output.push({
          type: "header",
          path,
        });
      }

      entries.forEach((item) => {
        output.push({
          ...item,

          displayName: lowercase ? item.name.toLowerCase() : item.name,

          bare,

          wide,
        });

        if (recursive && item.type === "directory") {
          walk(item, `${path}\\${item.name}`);
        }
      });
    };

    walk(this.current, this.pwd());

    return output;
  }

  pwd() {
    if (this.path.length === 0) {
      return "C:\\";
    }

    return `C:\\${this.path.join("\\")}`;
  }

  changeDirectory(path) {
    if (!path) return true;

    path = path.replace(/\\/g, "/");

    let workingPath = path.startsWith("/") ? [] : [...this.path];

    const parts = path.split("/").filter(Boolean);

    for (const part of parts) {
      if (part === ".") continue;

      if (part === "..") {
        if (workingPath.length > 0) {
          workingPath.pop();
        }
        continue;
      }

      let current = this.root;

      for (const folder of workingPath) {
        current = current.children?.[folder];
      }

      const key = Object.keys(current.children || {}).find(
        (k) => k.toLowerCase() === part.toLowerCase(),
      );

      if (!key) {
        return false;
      }

      const target = current.children[key];

      if (target.type !== "directory") {
        return false;
      }

      workingPath.push(key);
    }

    this.path = workingPath;

    this.current = this.root;

    for (const folder of this.path) {
      this.current = this.current.children[folder];
    }

    return true;
  }

  mkdir(name) {
    if (!this.current.children) {
      this.current.children = {};
    }

    if (this.exists(name)) {
      return false;
    }

    this.current.children[name] = {
      name,
      children: {},
      ...this.createMetadata("directory"),
    };

    this.update(this.current);

    return true;
  }

  delete(name) {
    const key = this.findKey(name);

    if (!key) {
      return false;
    }

    delete this.current.children[key];

    this.update(this.current);

    return true;
  }

  rename(oldName, newName) {
    const oldKey = this.findKey(oldName);

    if (!oldKey) {
      return false;
    }

    if (this.exists(newName)) {
      return false;
    }

    const item = this.current.children[oldKey];

    item.name = newName;

    this.current.children[newName] = item;

    delete this.current.children[oldKey];

    this.update(item);
    this.update(this.current);

    return true;
  }

  copy(source, destination) {
    const key = this.findKey(source);

    if (!key) {
      return false;
    }

    if (this.exists(destination)) {
      return false;
    }

    const clone = structuredClone(this.current.children[key]);

    clone.name = destination;

    clone.createdAt = new Date();
    clone.modifiedAt = new Date();
    clone.accessedAt = new Date();

    this.current.children[destination] = clone;

    this.update(this.current);

    return true;
  }

  move(source, destination) {
    const key = this.findKey(source);

    if (!key) {
      return false;
    }

    if (!this.copy(key, destination)) {
      return false;
    }

    delete this.current.children[key];

    this.update(this.current);

    return true;
  }

  count(node = this.current) {
    let files = 0;
    let directories = 0;

    const walk = (dir) => {
      Object.values(dir.children || {}).forEach((item) => {
        if (item.type === "directory") {
          directories++;
          walk(item);
        } else {
          files++;
        }
      });
    };

    walk(node);

    return {
      files,
      directories,
    };
  }

  createFile(name, content = "") {
    if (!this.current.children) {
      this.current.children = {};
    }

    if (this.exists(name)) {
      return false;
    }

    this.current.children[name] = {
      name,
      content,
      ...this.createMetadata("file", content.length),
    };

    this.update(this.current);

    return true;
  }

  writeFile(name, content) {
    const file = this.get(name);

    if (!file || file.type !== "file") {
      return false;
    }

    file.content = content;
    file.size = content.length;

    this.update(file);

    return true;
  }

  readFile(name) {
    const file = this.get(name);

    if (!file || file.type !== "file") {
      return null;
    }

    this.touch(file);

    return file.content;
  }

  isDirectory(name) {
    const item = this.get(name);

    return item?.type === "directory";
  }

  isFile(name) {
    const item = this.get(name);

    return item?.type === "file";
  }

  getPath(name) {
    return `${this.pwd()}\\${name}`;
  }

  isEmpty(name) {
    const dir = this.get(name);

    if (!dir || dir.type !== "directory") {
      return false;
    }

    return Object.keys(dir.children).length === 0;
  }

  deleteRecursive(name) {
    const key = this.findKey(name);

    if (!key) {
      return false;
    }

    delete this.current.children[key];

    this.update(this.current);

    return true;
  }

  mkdir(name) {
    if (!this.current.children) {
      this.current.children = {};
    }

    if (this.exists(name)) {
      return false;
    }

    this.current.children[name] = {
      name,
      children: {},
      ...this.createMetadata("directory"),
    };

    this.update(this.current);

    return true;
  }

  rmdir(name) {
    const key = this.findKey(name);

    if (!key) {
      return {
        success: false,
        reason: "notfound",
      };
    }

    const item = this.current.children[key];

    if (item.type !== "directory") {
      return {
        success: false,
        reason: "notdirectory",
      };
    }

    if (Object.keys(item.children).length > 0) {
      return {
        success: false,
        reason: "notempty",
      };
    }

    delete this.current.children[key];

    this.update(this.current);

    return {
      success: true,
    };
  }

  findKey(name) {
    return Object.keys(this.current.children || {}).find(
      (key) => key.toLowerCase() === name.toLowerCase(),
    );
  }

  existsFile(name) {
    const item = this.get(name);

    return item?.type === "file";
  }

  existsDirectory(name) {
    const item = this.get(name);

    return item?.type === "directory";
  }
}
