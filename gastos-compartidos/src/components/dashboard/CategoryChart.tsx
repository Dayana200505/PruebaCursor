import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { Group } from '../../types';
import { CATEGORY_COLORS } from '../../types';
import { getExpensesByCategory } from '../../utils/calculations';
import { formatCurrency } from '../../utils/format';
import { Card, CardHeader } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { PieChart as PieChartIcon } from 'lucide-react';

interface CategoryChartProps {
  group: Group;
}

export function CategoryChart({ group }: CategoryChartProps) {
  const data = getExpensesByCategory(group).map((item) => ({
    name: item.category,
    value: item.amount,
    color: CATEGORY_COLORS[item.category as keyof typeof CATEGORY_COLORS],
  }));

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader title="Gastos por categoría" />
        <EmptyState
          icon={<PieChartIcon className="w-8 h-8" />}
          title="Sin datos"
          description="Registra gastos para ver el gráfico por categoría."
        />
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader title="Gastos por categoría" subtitle="Distribución del total" />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              }}
            />
            <Legend
              verticalAlign="bottom"
              formatter={(value) => (
                <span className="text-sm text-slate-600">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
