class MemoryRepository {
  constructor() {
    this.items = new Map();
    this.nextId = 1;
  }

  getAll() {
    return Array.from(this.items.values());
  }

  getById(id) {
    return this.items.get(id) || null;
  }

  create(data) {
    const id = String(this.nextId++);
    const item = { id, ...data };
    this.items.set(id, item);
    return item;
  }

  update(id, data) {
    const existing = this.items.get(id);
    if (!existing) return null;
    const updated = { ...existing, ...data, id };
    this.items.set(id, updated);
    return updated;
  }

  delete(id) {
    const existing = this.items.get(id);
    if (!existing) return null;
    this.items.delete(id);
    return existing;
  }

  clear() {
    this.items.clear();
    this.nextId = 1;
  }
}

module.exports = MemoryRepository;