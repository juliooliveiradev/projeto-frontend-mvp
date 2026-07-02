import booksData from '../data/books.json';
import { loadInventory, mergeBookWithInventory, mergeBooksWithInventory } from './inventoryService';

const SIMULATED_DELAY = 800;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withInventory(books) {
  const inventory = loadInventory();
  return mergeBooksWithInventory(books, inventory);
}

function withInventoryBook(book) {
  const inventory = loadInventory();
  return mergeBookWithInventory(book, inventory);
}

export async function fetchBooks() {
  await delay(SIMULATED_DELAY);
  return withInventory(booksData);
}

export async function fetchBookById(id) {
  await delay(SIMULATED_DELAY);
  const book = booksData.find((item) => item.id === Number(id));
  if (!book) {
    throw new Error('Livro não encontrado');
  }
  return withInventoryBook(book);
}

export async function fetchFeaturedBooks() {
  await delay(SIMULATED_DELAY);
  const featured = booksData.filter((book) => book.rating >= 4.7).slice(0, 4);
  return withInventory(featured);
}

export async function searchBooks(query, category = 'all') {
  await delay(SIMULATED_DELAY);
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = booksData.filter((book) => {
    const matchesCategory = category === 'all' || book.category === category;
    const matchesQuery =
      !normalizedQuery ||
      book.title.toLowerCase().includes(normalizedQuery) ||
      book.author.toLowerCase().includes(normalizedQuery) ||
      book.description.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  return withInventory(filtered);
}

export function getCategories() {
  return [...new Set(booksData.map((book) => book.category))];
}
