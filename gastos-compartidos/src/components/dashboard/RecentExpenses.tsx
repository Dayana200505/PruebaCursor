import { ArrowRight, Receipt } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Expense, Group } from '../../types';
import { getParticipantName } from '../../utils/calculations';
import { formatCurrency, formatDate } from '../../utils/format';
import { CategoryBadge } from '../ui/Badge';
import { Card, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';

interface RecentExpensesProps {
  group: Group;
  groupId: string;
  limit?: number;
}

export function RecentExpenses({ group, groupId, limit = 5 }: RecentExpensesProps) {
  const recent = [...group.expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);

  return (
    <Card>
      <CardHeader
        title="Últimos gastos"
        subtitle="Actividad reciente del grupo"
        action={
          group.expenses.length > limit ? (
            <Link to={`/grupo/${groupId}?tab=gastos`}>
              <Button variant="ghost" size="sm">
                Ver todos
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          ) : null
        }
      />

      {recent.length === 0 ? (
        <EmptyState
          icon={<Receipt className="w-8 h-8" />}
          title="Sin gastos aún"
          description="Registra el primer gasto del evento."
        />
      ) : (
        <ul className="divide-y divide-border">
          {recent.map((expense: Expense) => (
            <li key={expense.id} className="py-3 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-slate-900 truncate">
                    {expense.description}
                  </span>
                  <CategoryBadge category={expense.category} />
                </div>
                <p className="text-sm text-muted mt-0.5">
                  {formatDate(expense.date)} ·{' '}
                  {getParticipantName(group.participants, expense.payerId)}
                </p>
              </div>
              <span className="font-semibold text-slate-900 shrink-0">
                {formatCurrency(expense.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
