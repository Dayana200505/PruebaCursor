import { useState } from 'react';
import { ArrowDownAZ, ArrowUpAZ, Filter, X } from 'lucide-react';
import type { ExpenseFilters as Filters, ExpenseCategory } from '../../types';
import { EXPENSE_CATEGORIES } from '../../types';
import { SearchInput } from '../ui/SearchInput';
import { Input, Select } from '../ui/Input';
import { Button } from '../ui/Button';

interface ExpenseFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function ExpenseFilters({ filters, onChange }: ExpenseFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  const update = (partial: Partial<Filters>) => {
    onChange({ ...filters, ...partial });
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.search;

  const clearFilters = () => {
    onChange({
      ...filters,
      search: '',
      category: 'all',
      dateFrom: '',
      dateTo: '',
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchInput
            value={filters.search}
            onChange={(search) => update({ search })}
            placeholder="Buscar por descripción u observaciones..."
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={showFilters ? 'primary' : 'secondary'}
            size="md"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4" />
            Filtros
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() =>
              update({
                sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc',
              })
            }
            title={`Ordenar ${filters.sortField === 'date' ? 'por fecha' : 'por monto'} ${filters.sortOrder === 'asc' ? 'ascendente' : 'descendente'}`}
          >
            {filters.sortOrder === 'asc' ? (
              <ArrowUpAZ className="w-4 h-4" />
            ) : (
              <ArrowDownAZ className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {showFilters ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 bg-slate-50 rounded-xl border border-border animate-slide-up">
          <Select
            label="Categoría"
            value={filters.category}
            onChange={(e) =>
              update({ category: e.target.value as ExpenseCategory | 'all' })
            }
            options={[
              { value: 'all', label: 'Todas las categorías' },
              ...EXPENSE_CATEGORIES.map((c) => ({ value: c, label: c })),
            ]}
          />
          <Input
            label="Desde"
            type="date"
            value={filters.dateFrom}
            onChange={(e) => update({ dateFrom: e.target.value })}
          />
          <Input
            label="Hasta"
            type="date"
            value={filters.dateTo}
            onChange={(e) => update({ dateTo: e.target.value })}
          />
          <Select
            label="Ordenar por"
            value={filters.sortField}
            onChange={(e) =>
              update({ sortField: e.target.value as 'date' | 'amount' })
            }
            options={[
              { value: 'date', label: 'Fecha' },
              { value: 'amount', label: 'Monto' },
            ]}
          />
        </div>
      ) : null}

      {hasActiveFilters ? (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted">Filtros activos:</span>
          {filters.search ? (
            <FilterTag label={`"${filters.search}"`} onRemove={() => update({ search: '' })} />
          ) : null}
          {filters.category !== 'all' ? (
            <FilterTag
              label={filters.category}
              onRemove={() => update({ category: 'all' })}
            />
          ) : null}
          {filters.dateFrom ? (
            <FilterTag
              label={`Desde ${filters.dateFrom}`}
              onRemove={() => update({ dateFrom: '' })}
            />
          ) : null}
          {filters.dateTo ? (
            <FilterTag
              label={`Hasta ${filters.dateTo}`}
              onRemove={() => update({ dateTo: '' })}
            />
          ) : null}
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs text-primary-600 hover:text-primary-700 font-medium"
          >
            Limpiar todo
          </button>
        </div>
      ) : null}
    </div>
  );
}

function FilterTag({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-100 text-primary-700 text-xs font-medium">
      {label}
      <button type="button" onClick={onRemove} aria-label="Quitar filtro">
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}
