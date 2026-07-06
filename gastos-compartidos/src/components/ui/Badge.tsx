import type { ExpenseCategory } from '../../types';
import { CATEGORY_COLORS } from '../../types';

interface BadgeProps {
  category: ExpenseCategory;
}

export function CategoryBadge({ category }: BadgeProps) {
  const color = CATEGORY_COLORS[category];

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
      style={{ backgroundColor: color }}
    >
      {category}
    </span>
  );
}

export function BalanceBadge({ balance }: { balance: number }) {
  if (Math.abs(balance) < 0.01) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
        Al día
      </span>
    );
  }

  if (balance > 0) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
        Recibe
      </span>
    );
  }

  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-700">
      Debe
    </span>
  );
}
