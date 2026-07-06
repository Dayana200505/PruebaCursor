import { ArrowDownLeft, ArrowUpRight, Scale, Users, Wallet } from 'lucide-react';
import type { Group } from '../../types';
import { calculateBalances, calculateTotalExpenses } from '../../utils/calculations';
import { formatBalance, formatCurrency } from '../../utils/format';
import { BalanceBadge } from '../ui/Badge';
import { Card, CardHeader } from '../ui/Card';
import { StatCard } from '../ui/Card';

interface FinancialSummaryProps {
  group: Group;
}

export function FinancialSummary({ group }: FinancialSummaryProps) {
  const total = calculateTotalExpenses(group);
  const balances = calculateBalances(group);
  const participantCount = group.participants.length;
  const sharePerPerson = participantCount > 0 ? total / participantCount : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total gastado"
          value={formatCurrency(total)}
          icon={<Wallet className="w-6 h-6" />}
          accent="primary"
        />
        <StatCard
          label="Participantes"
          value={participantCount}
          icon={<Users className="w-6 h-6" />}
          accent="cyan"
        />
        <StatCard
          label="Cuota por persona"
          value={formatCurrency(sharePerPerson)}
          icon={<Scale className="w-6 h-6" />}
          accent="emerald"
        />
      </div>

      {balances.length > 0 ? (
        <Card>
          <CardHeader
            title="Balance por participante"
            subtitle="Cuánto pagó cada uno vs. cuánto debería aportar"
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="pb-3 font-medium">Participante</th>
                  <th className="pb-3 font-medium text-right">Pagó</th>
                  <th className="pb-3 font-medium text-right hidden sm:table-cell">
                    Debe aportar
                  </th>
                  <th className="pb-3 font-medium text-right">Balance</th>
                  <th className="pb-3 font-medium text-center">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {balances.map((balance) => (
                  <tr key={balance.participantId} className="animate-fade-in">
                    <td className="py-3 font-medium text-slate-900">{balance.name}</td>
                    <td className="py-3 text-right text-slate-700">
                      {formatCurrency(balance.paid)}
                    </td>
                    <td className="py-3 text-right text-slate-700 hidden sm:table-cell">
                      {formatCurrency(balance.shouldPay)}
                    </td>
                    <td className="py-3 text-right">
                      <span
                        className={`font-semibold ${
                          balance.balance > 0.01
                            ? 'text-emerald-600'
                            : balance.balance < -0.01
                              ? 'text-rose-600'
                              : 'text-slate-600'
                        }`}
                      >
                        {formatBalance(balance.balance)}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <BalanceBadge balance={balance.balance} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-border">
            <h4 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Scale className="w-4 h-4" />
              Resumen de transferencias sugeridas
            </h4>
            <SettlementSuggestions balances={balances} />
          </div>
        </Card>
      ) : null}
    </div>
  );
}

function SettlementSuggestions({
  balances,
}: {
  balances: ReturnType<typeof calculateBalances>;
}) {
  const debtors = balances
    .filter((b) => b.balance < -0.01)
    .map((b) => ({ ...b, remaining: Math.abs(b.balance) }))
    .sort((a, b) => b.remaining - a.remaining);

  const creditors = balances
    .filter((b) => b.balance > 0.01)
    .map((b) => ({ ...b, remaining: b.balance }))
    .sort((a, b) => b.remaining - a.remaining);

  if (debtors.length === 0 && creditors.length === 0) {
    return (
      <p className="text-sm text-muted">
        Todos están al día. No hay transferencias pendientes.
      </p>
    );
  }

  const settlements: { from: string; to: string; amount: number }[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i]!.remaining, creditors[j]!.remaining);
    if (amount >= 0.01) {
      settlements.push({
        from: debtors[i]!.name,
        to: creditors[j]!.name,
        amount,
      });
    }
    debtors[i]!.remaining -= amount;
    creditors[j]!.remaining -= amount;
    if (debtors[i]!.remaining < 0.01) i++;
    if (creditors[j]!.remaining < 0.01) j++;
  }

  return (
    <ul className="space-y-2">
      {settlements.map((s, idx) => (
        <li
          key={idx}
          className="flex items-center gap-2 text-sm text-slate-700 flex-wrap"
        >
          <span className="font-medium text-slate-900">{s.from}</span>
          <ArrowUpRight className="w-4 h-4 text-rose-500 shrink-0" />
          <span>paga a</span>
          <span className="font-medium text-slate-900">{s.to}</span>
          <ArrowDownLeft className="w-4 h-4 text-emerald-500 shrink-0" />
          <span className="font-semibold text-primary-600">
            {formatCurrency(s.amount)}
          </span>
        </li>
      ))}
    </ul>
  );
}
