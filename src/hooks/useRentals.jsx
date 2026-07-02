import { createContext, useContext, useEffect, useState } from 'react';
import booksData from '../data/books.json';
import {
  addDays,
  calculateFine,
  getDaysOverdue,
  isOverdue,
  toISODate,
} from '../utils/dateUtils';
import { useAuth } from './useAuth';
import { useInventory } from './useInventory';

const RentalsContext = createContext(null);
const RENTALS_KEY = 'bookverse-rentals';

function loadRentals() {
  try {
    const stored = localStorage.getItem(RENTALS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function RentalsProvider({ children }) {
  const { user } = useAuth();
  const { hasStock, decreaseStock, increaseStock, getStock } = useInventory();
  const [rentals, setRentals] = useState(loadRentals);

  useEffect(() => {
    localStorage.setItem(RENTALS_KEY, JSON.stringify(rentals));
  }, [rentals]);

  function getBookById(bookId) {
    return booksData.find((book) => book.id === Number(bookId));
  }

  function isBookRentedByUser(bookId) {
    if (!user) return false;
    return rentals.some(
      (rental) =>
        rental.userId === user.id &&
        rental.bookId === Number(bookId) &&
        !rental.returnedAt
    );
  }

  function isBookAvailableForRent(bookId) {
    if (!hasStock(bookId)) return false;
    if (isBookRentedByUser(bookId)) return false;
    return true;
  }

  function getUserRentals(userId) {
    return rentals.filter((rental) => rental.userId === userId);
  }

  function getUserActiveRentals(userId) {
    return getUserRentals(userId).filter((rental) => !rental.returnedAt);
  }

  function getUserOverdueRentals(userId) {
    return getUserActiveRentals(userId).filter((rental) =>
      isOverdue(rental.dueDate, rental.returnedAt)
    );
  }

  function getOverdueSummary(userId) {
    const overdueRentals = getUserOverdueRentals(userId);
    const totalDays = overdueRentals.reduce(
      (sum, rental) => sum + getDaysOverdue(rental.dueDate),
      0
    );
    const totalFine = overdueRentals.reduce(
      (sum, rental) => sum + calculateFine(rental.dueDate),
      0
    );

    return { overdueRentals, totalDays, totalFine };
  }

  function rentBook(bookId, days) {
    if (!user) {
      return { success: false, message: 'Faça login para alugar livros.' };
    }

    const book = getBookById(bookId);
    if (!book) {
      return { success: false, message: 'Livro não encontrado.' };
    }

    if (!hasStock(bookId)) {
      return { success: false, message: 'Este livro não está disponível — estoque esgotado.' };
    }

    if (isBookRentedByUser(bookId)) {
      return { success: false, message: 'Você já possui este livro alugado.' };
    }

    const rentalDays = Number(days);
    if (!rentalDays || rentalDays < 1 || rentalDays > 60) {
      return { success: false, message: 'Informe um período entre 1 e 60 dias.' };
    }

    const startDate = toISODate(new Date());
    const dueDate = toISODate(addDays(new Date(), rentalDays));

    const rental = {
      id: `rental-${Date.now()}`,
      userId: user.id,
      bookId: book.id,
      bookTitle: book.title,
      bookCover: book.cover,
      bookAuthor: book.author,
      startDate,
      dueDate,
      daysRented: rentalDays,
      returnedAt: null,
    };

    const stockBefore = getStock(bookId).quantity;
    decreaseStock(bookId);
    setRentals((prev) => [...prev, rental]);

    const remaining = stockBefore - 1;

    return {
      success: true,
      message: `"${book.title}" alugado por ${rentalDays} dia(s). Devolução até ${formatDueDate(dueDate)}. Restam ${remaining} exemplar(es) na biblioteca.`,
      rental,
    };
  }

  function returnBook(rentalId) {
    const rental = rentals.find((item) => item.id === rentalId);
    if (!rental) {
      return { success: false, message: 'Aluguel não encontrado.' };
    }

    if (rental.returnedAt) {
      return { success: false, message: 'Este livro já foi devolvido.' };
    }

    const returnedAt = toISODate(new Date());
    const daysLate = getDaysOverdue(rental.dueDate);
    const fine = calculateFine(rental.dueDate);

    const stockBefore = getStock(rental.bookId).quantity;
    increaseStock(rental.bookId);
    setRentals((prev) =>
      prev.map((item) =>
        item.id === rentalId ? { ...item, returnedAt } : item
      )
    );

    const stockMessage = ` Estoque atualizado: ${stockBefore + 1} exemplar(es) disponível(is).`;

    if (daysLate > 0) {
      return {
        success: true,
        message: `Devolução registrada com ${daysLate} dia(s) de atraso. Multa: R$ ${fine.toFixed(2)}.${stockMessage}`,
        fine,
        daysLate,
      };
    }

    return {
      success: true,
      message: `"${rental.bookTitle}" devolvido dentro do prazo. Obrigado!${stockMessage}`,
      fine: 0,
      daysLate: 0,
    };
  }

  return (
    <RentalsContext.Provider
      value={{
        rentals,
        rentBook,
        returnBook,
        isBookAvailableForRent,
        isBookRentedByUser,
        getUserRentals,
        getUserActiveRentals,
        getUserOverdueRentals,
        getOverdueSummary,
      }}
    >
      {children}
    </RentalsContext.Provider>
  );
}

function formatDueDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function useRentals() {
  const context = useContext(RentalsContext);
  if (!context) {
    throw new Error('useRentals deve ser usado dentro de RentalsProvider');
  }
  return context;
}
