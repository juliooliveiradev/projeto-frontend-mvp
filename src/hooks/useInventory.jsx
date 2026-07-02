import { createContext, useContext, useEffect, useState } from 'react';
import {
  decreaseQuantity,
  increaseQuantity,
  loadInventory,
  mergeBookWithInventory,
  mergeBooksWithInventory,
  saveInventory,
} from '../services/inventoryService';

const InventoryContext = createContext(null);

export function InventoryProvider({ children }) {
  const [inventory, setInventory] = useState(loadInventory);

  useEffect(() => {
    saveInventory(inventory);
  }, [inventory]);

  function getStock(bookId) {
    return inventory[bookId] ?? { quantity: 0, available: false };
  }

  function decreaseStock(bookId) {
    setInventory((prev) => decreaseQuantity(prev, bookId));
  }

  function increaseStock(bookId) {
    setInventory((prev) => increaseQuantity(prev, bookId));
  }

  function mergeBook(book) {
    if (!book) return null;
    return mergeBookWithInventory(book, inventory);
  }

  function mergeBooks(books) {
    return mergeBooksWithInventory(books, inventory);
  }

  function hasStock(bookId) {
    return getStock(bookId).quantity > 0;
  }

  return (
    <InventoryContext.Provider
      value={{
        inventory,
        getStock,
        decreaseStock,
        increaseStock,
        mergeBook,
        mergeBooks,
        hasStock,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory deve ser usado dentro de InventoryProvider');
  }
  return context;
}
