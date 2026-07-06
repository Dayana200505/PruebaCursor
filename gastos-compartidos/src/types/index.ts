export type ExpenseCategory =
  | 'Comida'
  | 'Bebidas'
  | 'Transporte'
  | 'Alquiler'
  | 'Otros';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Comida',
  'Bebidas',
  'Transporte',
  'Alquiler',
  'Otros',
];

export interface Participant {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  payerId: string;
  category: ExpenseCategory;
  notes?: string;
}

export interface Group {
  id: string;
  name: string;
  participants: Participant[];
  expenses: Expense[];
  createdAt: string;
}

export interface ParticipantBalance {
  participantId: string;
  name: string;
  paid: number;
  shouldPay: number;
  balance: number;
}

export type SortField = 'date' | 'amount';
export type SortOrder = 'asc' | 'desc';

export interface ExpenseFilters {
  search: string;
  category: ExpenseCategory | 'all';
  dateFrom: string;
  dateTo: string;
  sortField: SortField;
  sortOrder: SortOrder;
}

export const DEFAULT_EXPENSE_FILTERS: ExpenseFilters = {
  search: '',
  category: 'all',
  dateFrom: '',
  dateTo: '',
  sortField: 'date',
  sortOrder: 'desc',
};

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Comida: '#6366f1',
  Bebidas: '#8b5cf6',
  Transporte: '#06b6d4',
  Alquiler: '#f59e0b',
  Otros: '#64748b',
};

export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  Comida: '🍽️',
  Bebidas: '🥤',
  Transporte: '🚗',
  Alquiler: '🏠',
  Otros: '📦',
};
