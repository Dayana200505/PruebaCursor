import type { Expense, ExpenseFilters, Group } from '../types';

const STORAGE_KEY = 'gastos-compartidos-data';

export function loadGroups(): Group[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Group[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveGroups(groups: Group[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
}

export function filterAndSortExpenses(
  expenses: Expense[],
  filters: ExpenseFilters,
): Expense[] {
  let result = [...expenses];

  if (filters.search.trim()) {
    const query = filters.search.toLowerCase();
    result = result.filter(
      (expense) =>
        expense.description.toLowerCase().includes(query) ||
        expense.notes?.toLowerCase().includes(query),
    );
  }

  if (filters.category !== 'all') {
    result = result.filter((expense) => expense.category === filters.category);
  }

  if (filters.dateFrom) {
    result = result.filter((expense) => expense.date >= filters.dateFrom);
  }

  if (filters.dateTo) {
    result = result.filter((expense) => expense.date <= filters.dateTo);
  }

  result.sort((a, b) => {
    const multiplier = filters.sortOrder === 'asc' ? 1 : -1;
    if (filters.sortField === 'amount') {
      return (a.amount - b.amount) * multiplier;
    }
    return a.date.localeCompare(b.date) * multiplier;
  });

  return result;
}

export function seedDemoData(): Group[] {
  const juanId = crypto.randomUUID();
  const anaId = crypto.randomUUID();
  const pedroId = crypto.randomUUID();
  const groupId = crypto.randomUUID();

  return [
    {
      id: groupId,
      name: 'Parrillada del fin de semana',
      createdAt: new Date().toISOString(),
      participants: [
        { id: juanId, name: 'Juan' },
        { id: anaId, name: 'Ana' },
        { id: pedroId, name: 'Pedro' },
      ],
      expenses: [
        {
          id: crypto.randomUUID(),
          description: 'Carne y carbones',
          amount: 300,
          date: getTodayISO(),
          payerId: juanId,
          category: 'Comida',
        },
        {
          id: crypto.randomUUID(),
          description: 'Bebidas y hielo',
          amount: 100,
          date: getTodayISO(),
          payerId: anaId,
          category: 'Bebidas',
        },
        {
          id: crypto.randomUUID(),
          description: 'Utensilios y carbón extra',
          amount: 200,
          date: getTodayISO(),
          payerId: pedroId,
          category: 'Otros',
        },
      ],
    },
  ];
}

function getTodayISO(): string {
  return new Date().toISOString().split('T')[0]!;
}
