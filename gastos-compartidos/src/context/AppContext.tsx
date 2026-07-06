import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Expense, Group, Participant } from '../types';
import { generateId } from '../utils/calculations';
import { loadGroups, saveGroups, seedDemoData } from '../utils/storage';

interface AppContextValue {
  groups: Group[];
  createGroup: (name: string) => Group;
  updateGroup: (id: string, name: string) => void;
  deleteGroup: (id: string) => void;
  getGroup: (id: string) => Group | undefined;
  addParticipant: (groupId: string, name: string) => void;
  updateParticipant: (groupId: string, participantId: string, name: string) => void;
  deleteParticipant: (groupId: string, participantId: string) => void;
  addExpense: (groupId: string, expense: Omit<Expense, 'id'>) => void;
  updateExpense: (groupId: string, expenseId: string, expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (groupId: string, expenseId: string) => void;
  loadDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function persist(groups: Group[]) {
  saveGroups(groups);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [groups, setGroups] = useState<Group[]>(() => loadGroups());

  const updateGroups = useCallback((updater: (prev: Group[]) => Group[]) => {
    setGroups((prev) => {
      const next = updater(prev);
      persist(next);
      return next;
    });
  }, []);

  const createGroup = useCallback(
    (name: string): Group => {
      const group: Group = {
        id: generateId(),
        name: name.trim(),
        participants: [],
        expenses: [],
        createdAt: new Date().toISOString(),
      };
      updateGroups((prev) => [group, ...prev]);
      return group;
    },
    [updateGroups],
  );

  const updateGroup = useCallback(
    (id: string, name: string) => {
      updateGroups((prev) =>
        prev.map((group) =>
          group.id === id ? { ...group, name: name.trim() } : group,
        ),
      );
    },
    [updateGroups],
  );

  const deleteGroup = useCallback(
    (id: string) => {
      updateGroups((prev) => prev.filter((group) => group.id !== id));
    },
    [updateGroups],
  );

  const getGroup = useCallback(
    (id: string) => groups.find((group) => group.id === id),
    [groups],
  );

  const addParticipant = useCallback(
    (groupId: string, name: string) => {
      const participant: Participant = { id: generateId(), name: name.trim() };
      updateGroups((prev) =>
        prev.map((group) =>
          group.id === groupId
            ? { ...group, participants: [...group.participants, participant] }
            : group,
        ),
      );
    },
    [updateGroups],
  );

  const updateParticipant = useCallback(
    (groupId: string, participantId: string, name: string) => {
      updateGroups((prev) =>
        prev.map((group) =>
          group.id === groupId
            ? {
                ...group,
                participants: group.participants.map((p) =>
                  p.id === participantId ? { ...p, name: name.trim() } : p,
                ),
              }
            : group,
        ),
      );
    },
    [updateGroups],
  );

  const deleteParticipant = useCallback(
    (groupId: string, participantId: string) => {
      updateGroups((prev) =>
        prev.map((group) =>
          group.id === groupId
            ? {
                ...group,
                participants: group.participants.filter(
                  (p) => p.id !== participantId,
                ),
                expenses: group.expenses.filter(
                  (e) => e.payerId !== participantId,
                ),
              }
            : group,
        ),
      );
    },
    [updateGroups],
  );

  const addExpense = useCallback(
    (groupId: string, expense: Omit<Expense, 'id'>) => {
      const newExpense: Expense = { ...expense, id: generateId() };
      updateGroups((prev) =>
        prev.map((group) =>
          group.id === groupId
            ? { ...group, expenses: [newExpense, ...group.expenses] }
            : group,
        ),
      );
    },
    [updateGroups],
  );

  const updateExpense = useCallback(
    (groupId: string, expenseId: string, expense: Omit<Expense, 'id'>) => {
      updateGroups((prev) =>
        prev.map((group) =>
          group.id === groupId
            ? {
                ...group,
                expenses: group.expenses.map((e) =>
                  e.id === expenseId ? { ...expense, id: expenseId } : e,
                ),
              }
            : group,
        ),
      );
    },
    [updateGroups],
  );

  const deleteExpense = useCallback(
    (groupId: string, expenseId: string) => {
      updateGroups((prev) =>
        prev.map((group) =>
          group.id === groupId
            ? {
                ...group,
                expenses: group.expenses.filter((e) => e.id !== expenseId),
              }
            : group,
        ),
      );
    },
    [updateGroups],
  );

  const loadDemoData = useCallback(() => {
    const demo = seedDemoData();
    updateGroups((prev) => [...demo, ...prev]);
  }, [updateGroups]);

  const value = useMemo(
    () => ({
      groups,
      createGroup,
      updateGroup,
      deleteGroup,
      getGroup,
      addParticipant,
      updateParticipant,
      deleteParticipant,
      addExpense,
      updateExpense,
      deleteExpense,
      loadDemoData,
    }),
    [
      groups,
      createGroup,
      updateGroup,
      deleteGroup,
      getGroup,
      addParticipant,
      updateParticipant,
      deleteParticipant,
      addExpense,
      updateExpense,
      deleteExpense,
      loadDemoData,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp debe usarse dentro de AppProvider');
  }
  return context;
}
