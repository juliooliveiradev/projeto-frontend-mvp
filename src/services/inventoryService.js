import booksData from '../data/books.json';

const INVENTORY_KEY = 'bookverse-inventory';

function getInitialStock(book) {
  const quantity = book.quantity ?? 0;
  return {
    quantity,
    available: quantity > 0,
  };
}

export function createInitialInventory() {
  const inventory = {};
  booksData.forEach((book) => {
    inventory[book.id] = getInitialStock(book);
  });
  return inventory;
}

export function loadInventory() {
  try {
    const stored = localStorage.getItem(INVENTORY_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      booksData.forEach((book) => {
        if (!(book.id in parsed)) {
          parsed[book.id] = getInitialStock(book);
        }
      });
      return parsed;
    }
  } catch {
    /* usa inventário inicial */
  }

  const initial = createInitialInventory();
  saveInventory(initial);
  return initial;
}

export function saveInventory(inventory) {
  localStorage.setItem(INVENTORY_KEY, JSON.stringify(inventory));
}

export function mergeBookWithInventory(book, inventory) {
  const stock = inventory[book.id] ?? { quantity: 0, available: false };
  return {
    ...book,
    quantity: stock.quantity,
    available: stock.quantity > 0,
  };
}

export function mergeBooksWithInventory(books, inventory) {
  return books.map((book) => mergeBookWithInventory(book, inventory));
}

export function decreaseQuantity(inventory, bookId) {
  const next = { ...inventory };
  const current = next[bookId] ?? { quantity: 0, available: false };
  const newQuantity = Math.max(0, current.quantity - 1);

  next[bookId] = {
    quantity: newQuantity,
    available: newQuantity > 0,
  };

  return next;
}

export function increaseQuantity(inventory, bookId) {
  const next = { ...inventory };
  const book = booksData.find((item) => item.id === Number(bookId));
  const maxQuantity = book?.quantity ?? Infinity;
  const current = next[bookId] ?? { quantity: 0, available: false };
  const newQuantity = Math.min(current.quantity + 1, maxQuantity);

  next[bookId] = {
    quantity: newQuantity,
    available: newQuantity > 0,
  };

  return next;
}

export function getMaxQuantity(bookId) {
  const book = booksData.find((item) => item.id === Number(bookId));
  return book?.quantity ?? 0;
}
