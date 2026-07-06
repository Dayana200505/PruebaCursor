import { Calendar, Pencil, Trash2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Group } from '../../types';
import { calculateTotalExpenses } from '../../utils/calculations';
import { formatCurrency, formatDate } from '../../utils/format';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface GroupCardProps {
  group: Group;
  onEdit: (group: Group) => void;
  onDelete: (group: Group) => void;
}

export function GroupCard({ group, onEdit, onDelete }: GroupCardProps) {
  const total = calculateTotalExpenses(group);
  const participantCount = group.participants.length;
  const expenseCount = group.expenses.length;

  return (
    <Card hover className="animate-slide-up group">
      <Link to={`/grupo/${group.id}`} className="block">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-slate-900 truncate group-hover:text-primary-600 transition-colors">
              {group.name}
            </h3>
            <p className="text-sm text-muted flex items-center gap-1.5 mt-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(group.createdAt.split('T')[0]!)}
            </p>
          </div>
          <div className="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                onEdit(group);
              }}
              aria-label="Editar grupo"
            >
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                onDelete(group);
              }}
              aria-label="Eliminar grupo"
            >
              <Trash2 className="w-4 h-4 text-rose-500" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted uppercase tracking-wide">Total</p>
            <p className="text-sm font-semibold text-slate-900">{formatCurrency(total)}</p>
          </div>
          <div>
            <p className="text-xs text-muted uppercase tracking-wide flex items-center gap-1">
              <Users className="w-3 h-3" /> Personas
            </p>
            <p className="text-sm font-semibold text-slate-900">{participantCount}</p>
          </div>
          <div>
            <p className="text-xs text-muted uppercase tracking-wide">Gastos</p>
            <p className="text-sm font-semibold text-slate-900">{expenseCount}</p>
          </div>
        </div>
      </Link>
    </Card>
  );
}
