import { useState, type FormEvent } from 'react';
import type { Expense, ExpenseCategory, Participant } from '../../types';
import { EXPENSE_CATEGORIES } from '../../types';
import { getTodayISO } from '../../utils/format';
import { Input, Select, Textarea } from '../ui/Input';
import { Button } from '../ui/Button';

interface ExpenseFormProps {
  participants: Participant[];
  initialExpense?: Expense;
  onSubmit: (expense: Omit<Expense, 'id'>) => void;
  onCancel: () => void;
}

export function ExpenseForm({
  participants,
  initialExpense,
  onSubmit,
  onCancel,
}: ExpenseFormProps) {
  const [description, setDescription] = useState(initialExpense?.description ?? '');
  const [amount, setAmount] = useState(initialExpense?.amount.toString() ?? '');
  const [date, setDate] = useState(initialExpense?.date ?? getTodayISO());
  const [payerId, setPayerId] = useState(initialExpense?.payerId ?? participants[0]?.id ?? '');
  const [category, setCategory] = useState<ExpenseCategory>(
    initialExpense?.category ?? 'Comida',
  );
  const [notes, setNotes] = useState(initialExpense?.notes ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!description.trim()) newErrors.description = 'La descripción es obligatoria';
    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Ingresa un monto válido mayor a 0';
    }
    if (!date) newErrors.date = 'La fecha es obligatoria';
    if (!payerId) newErrors.payerId = 'Selecciona quién pagó';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      description: description.trim(),
      amount: parseFloat(amount),
      date,
      payerId,
      category,
      notes: notes.trim() || undefined,
    });
  };

  if (participants.length === 0) {
    return (
      <div className="text-center py-6 text-muted">
        <p>Agrega participantes antes de registrar gastos.</p>
        <Button variant="secondary" className="mt-4" onClick={onCancel}>
          Cerrar
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Descripción"
        placeholder="Ej: Cena en restaurante, Taxi al aeropuerto..."
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
          setErrors((prev) => ({ ...prev, description: '' }));
        }}
        error={errors.description}
        autoFocus
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Monto (Bs.)"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setErrors((prev) => ({ ...prev, amount: '' }));
          }}
          error={errors.amount}
        />
        <Input
          label="Fecha"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          error={errors.date}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Quién pagó"
          value={payerId}
          onChange={(e) => setPayerId(e.target.value)}
          error={errors.payerId}
          options={participants.map((p) => ({ value: p.id, label: p.name }))}
        />
        <Select
          label="Categoría"
          value={category}
          onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
          options={EXPENSE_CATEGORIES.map((c) => ({ value: c, label: c }))}
        />
      </div>

      <Textarea
        label="Observaciones (opcional)"
        placeholder="Notas adicionales sobre este gasto..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="flex-1">
          {initialExpense ? 'Guardar cambios' : 'Registrar gasto'}
        </Button>
      </div>
    </form>
  );
}
