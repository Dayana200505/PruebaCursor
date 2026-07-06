import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { Group } from '../../types';
import { getPaidByParticipant } from '../../utils/calculations';
import { formatCurrency } from '../../utils/format';
import { Card, CardHeader } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { BarChart3 } from 'lucide-react';

interface ParticipantChartProps {
  group: Group;
}

export function ParticipantChart({ group }: ParticipantChartProps) {
  const data = getPaidByParticipant(group);

  if (data.every((d) => d.amount === 0)) {
    return (
      <Card>
        <CardHeader title="Pagos por participante" />
        <EmptyState
          icon={<BarChart3 className="w-8 h-8" />}
          title="Sin datos"
          description="Registra gastos para ver cuánto ha pagado cada persona."
        />
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader
        title="Pagos por participante"
        subtitle="Total pagado por cada integrante"
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickFormatter={(v) => `${v}`}
            />
            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              }}
            />
            <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
