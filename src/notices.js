const CATEGORIES = ['Academics', 'Events', 'Campus life', 'Safety', 'General'];

function createStore() {
  const items = [];
  let nextId = 1;
  return {
    list: () => [...items].reverse(),
    add({ title, body, category } = {}) {
      if (typeof title !== 'string' || typeof body !== 'string' || !title.trim() || !body.trim())
        throw new Error('Title and details are required');
      if (title.length > 80 || body.length > 500) throw new Error('Notice is too long');
      const item = { id: nextId++, title: title.trim(), body: body.trim(),
        category: CATEGORIES.includes(category) ? category : 'General', createdAt: new Date().toISOString() };
      items.push(item);
      return item;
    },
    remove(id) {
      const i = items.findIndex(n => n.id === id);
      if (i < 0) return false;
      items.splice(i, 1);
      return true;
    }
  };
}
module.exports = { createStore };
