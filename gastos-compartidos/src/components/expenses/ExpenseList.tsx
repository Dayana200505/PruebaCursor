import { Calendar, Pencil, Receipt, Trash2 } from 'lucide-react';
import type { Expense, Group } from '../../types';
import { getParticipantName } from '../../utils/calculations';
import { formatCurrency, formatDate } from '../../utils/format';
import { CategoryBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';

interface ExpenseListProps {
  expenses: Expense[];
  group: Group;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
}

export function ExpenseList({ expenses, group, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        icon={<Receipt className="w-8 h-8" />}
        title="Sin gastos"
        description="No hay gastos que coincidan con los filtros actuales."
      />
    );
  }

  return (
    <ul className="divide-y divide-border">
      {expenses.map((expense, index) => {
        const payerName = getParticipantName(group.participants, expense.payerId);

        return (
          <li
            key={expense.id}
            className="py-4 flex flex-col sm:flex-row sm:items-center gap-3 animate-fade-in"
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h4 className="font-medium text-slate-900">{expense.description}</h4>
                <CategoryBadge category={expense.category} />
              </div>
              <div className="flex items-center gap-3 text-sm text-muted flex-wrap">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(expense.date)}
                </span>
                <span>Pagó: {payerName}</span>
              </div>
              {expense.notes ? (
                <p className="text-sm text-muted mt-1 italic">{expense.notes}</p>
              ) : null}
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-lg font-bold text-slate-900">
                {formatCurrency(expense.amount)}
              </span>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(expense)}
                  aria-label="Editar gasto"
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(expense)}
                  aria-label="Eliminar gasto"
                >
                  <Trash2 className="w-4 h-4 text-rose-500" />
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
