// src/data/itemsDB.js

// Almacenamiento en memoria para items (productos/cosas a gestionar)
let items = [];

function generateId() {
  return Date.now().toString();
}

export function createItem({ title, description, price, imageUri, categoryId }) {
  const newItem = {
    id: generateId(),
    title: title || '',
    description: description || '',
    price: price || '',
    imageUri: imageUri || '',
    categoryId: categoryId || null,
  };
  items.push(newItem);
  return newItem;
}

export function getItems(categoryId = null) {
  // si se pasa categoryId, filtramos por categoría
  if (categoryId) return items.filter(i => i.categoryId === categoryId);
  // devolvemos copia para evitar mutaciones externas
  return [...items];
}

export function getItemById(id) {
  return items.find(i => i.id === id) || null;
}

export function updateItem(id, updates) {
  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return false;
  items[idx] = { ...items[idx], ...updates };
  return true;
}

export function deleteItem(id) {
  const originalLen = items.length;
  items = items.filter(i => i.id !== id);
  return items.length !== originalLen;
}

// Función de ayuda para tests o reinicio
export function clearItems() {
  items = [];
}
