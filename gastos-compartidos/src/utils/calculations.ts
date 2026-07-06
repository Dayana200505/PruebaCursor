import type { Group, ParticipantBalance } from '../types';

export function generateId(): string {
  return crypto.randomUUID();
}

export function calculateTotalExpenses(group: Group): number {
  return group.expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

export function calculateBalances(group: Group): ParticipantBalance[] {
  const total = calculateTotalExpenses(group);
  const participantCount = group.participants.length;

  if (participantCount === 0) return [];

  const shouldPay = total / participantCount;

  const paidMap = new Map<string, number>();
  group.participants.forEach((participant) => {
    paidMap.set(participant.id, 0);
  });

  group.expenses.forEach((expense) => {
    const current = paidMap.get(expense.payerId) ?? 0;
    paidMap.set(expense.payerId, current + expense.amount);
  });

  return group.participants.map((participant) => {
    const paid = paidMap.get(participant.id) ?? 0;
    return {
      participantId: participant.id,
      name: participant.name,
      paid,
      shouldPay,
      balance: paid - shouldPay,
    };
  });
}

export function getParticipantName(
  participants: Group['participants'],
  participantId: string,
): string {
  return participants.find((p) => p.id === participantId)?.name ?? 'Desconocido';
}

export function getExpensesByCategory(group: Group) {
  const totals = new Map<string, number>();

  group.expenses.forEach((expense) => {
    const current = totals.get(expense.category) ?? 0;
    totals.set(expense.category, current + expense.amount);
  });

  return Array.from(totals.entries()).map(([category, amount]) => ({
    category,
    amount,
  }));
}

export function getPaidByParticipant(group: Group) {
  const paidMap = new Map<string, number>();

  group.participants.forEach((participant) => {
    paidMap.set(participant.name, 0);
  });

  group.expenses.forEach((expense) => {
    const name = getParticipantName(group.participants, expense.payerId);
    const current = paidMap.get(name) ?? 0;
    paidMap.set(name, current + expense.amount);
  });

  return Array.from(paidMap.entries()).map(([name, amount]) => ({
    name,
    amount,
  }));
}
