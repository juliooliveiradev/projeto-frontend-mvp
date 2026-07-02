export const FINE_PER_DAY = 2;

export function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(date, days) {
  const result = startOfDay(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function formatDate(date) {
  return startOfDay(date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function getDaysOverdue(dueDate) {
  const today = startOfDay(new Date());
  const due = startOfDay(dueDate);
  const diffMs = today.getTime() - due.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
}

export function calculateFine(dueDate) {
  return getDaysOverdue(dueDate) * FINE_PER_DAY;
}

export function isOverdue(dueDate, returnedAt) {
  if (returnedAt) return false;
  return getDaysOverdue(dueDate) > 0;
}

export function toISODate(date) {
  return startOfDay(date).toISOString().split('T')[0];
}

export function parseISODate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}
