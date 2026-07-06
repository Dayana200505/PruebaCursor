const CURRENCY = 'Bs.';

export function formatCurrency(amount: number): string {
  const formatted = amount.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${CURRENCY} ${formatted}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('es-VE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatBalance(balance: number): string {
  if (Math.abs(balance) < 0.01) return 'Al día';
  if (balance > 0) return `Recibe ${formatCurrency(balance)}`;
  return `Debe ${formatCurrency(Math.abs(balance))}`;
}

export function getTodayISO(): string {
  return new Date().toISOString().split('T')[0]!;
}
