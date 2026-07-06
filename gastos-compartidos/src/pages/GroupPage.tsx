import {
  ArrowLeft,
  LayoutDashboard,
  Pencil,
  Plus,
  Receipt,
  Scale,
  Trash2,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CategoryChart } from '../components/dashboard/CategoryChart';
import { FinancialSummary } from '../components/dashboard/FinancialSummary';
import { ParticipantChart } from '../components/dashboard/ParticipantChart';
import { RecentExpenses } from '../components/dashboard/RecentExpenses';
import { ExpenseFilters } from '../components/expenses/ExpenseFilters';
import { ExpenseForm } from '../components/expenses/ExpenseForm';
import { ExpenseList } from '../components/expenses/ExpenseList';
import { GroupForm } from '../components/groups/GroupForm';
import { Layout } from '../components/layout/Layout';
import { ParticipantList } from '../components/participants/ParticipantList';
import { Button } from '../components/ui/Button';
import { StatCard } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Modal } from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import {
  DEFAULT_EXPENSE_FILTERS,
  type Expense,
  type ExpenseFilters as Filters,
  type Participant,
} from '../types';
import { calculateTotalExpenses } from '../utils/calculations';
import { formatCurrency } from '../utils/format';
import { filterAndSortExpenses } from '../utils/storage';

type Tab = 'dashboard' | 'gastos' | 'participantes' | 'resumen';

const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'gastos', label: 'Gastos', icon: Receipt },
  { id: 'participantes', label: 'Participantes', icon: Users },
  { id: 'resumen', label: 'Resumen', icon: Scale },
];

export function GroupPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    getGroup,
    updateGroup,
    deleteGroup,
    addParticipant,
    updateParticipant,
    deleteParticipant,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useApp();
  const { showToast } = useToast();

  const group = id ? getGroup(id) : undefined;
  const activeTab = (searchParams.get('tab') as Tab) || 'dashboard';

  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null);
  const [deletingParticipant, setDeletingParticipant] = useState<Participant | null>(null);
  const [showEditGroup, setShowEditGroup] = useState(false);
  const [showDeleteGroup, setShowDeleteGroup] = useState(false);
  const [filters, setFilters] = useState<Filters>(DEFAULT_EXPENSE_FILTERS);

  if (!group) {
    return <Navigate to="/" replace />;
  }

  const total = calculateTotalExpenses(group);
  const filteredExpenses = filterAndSortExpenses(group.expenses, filters);

  const setTab = (tab: Tab) => {
    setSearchParams({ tab });
  };

  const handleAddExpense = (expense: Omit<Expense, 'id'>) => {
    addExpense(group.id, expense);
    setShowExpenseModal(false);
    showToast('Gasto registrado correctamente');
  };

  const handleEditExpense = (expense: Omit<Expense, 'id'>) => {
    if (!editingExpense) return;
    updateExpense(group.id, editingExpense.id, expense);
    setEditingExpense(null);
    showToast('Gasto actualizado');
  };

  const handleDeleteExpense = () => {
    if (!deletingExpense) return;
    deleteExpense(group.id, deletingExpense.id);
    showToast('Gasto eliminado');
    setDeletingExpense(null);
  };

  const handleDeleteParticipant = () => {
    if (!deletingParticipant) return;
    deleteParticipant(group.id, deletingParticipant.id);
    showToast(`Participante "${deletingParticipant.name}" eliminado`);
    setDeletingParticipant(null);
  };

  const handleDeleteGroup = () => {
    deleteGroup(group.id);
    showToast(`Grupo "${group.name}" eliminado`);
    navigate('/');
  };

  return (
    <Layout>
      <div className="animate-fade-in">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a grupos
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {group.name}
              </h1>
              <p className="text-muted mt-1">
                {group.participants.length} participante
                {group.participants.length !== 1 ? 's' : ''} ·{' '}
                {group.expenses.length} gasto
                {group.expenses.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button onClick={() => setShowExpenseModal(true)}>
                <Plus className="w-4 h-4" />
                Nuevo gasto
              </Button>
              <Button variant="secondary" size="md" onClick={() => setShowEditGroup(true)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="md" onClick={() => setShowDeleteGroup(true)}>
                <Trash2 className="w-4 h-4 text-rose-500" />
              </Button>
            </div>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto pb-2 mb-6 border-b border-border -mx-1 px-1">
          {tabs.map(({ id: tabId, label, icon: Icon }) => (
            <button
              key={tabId}
              type="button"
              onClick={() => setTab(tabId)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tabId
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-muted hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </nav>

        {activeTab === 'dashboard' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <StatCard
                label="Total gastado"
                value={formatCurrency(total)}
                icon={<Receipt className="w-6 h-6" />}
                accent="primary"
              />
              <StatCard
                label="Participantes"
                value={group.participants.length}
                icon={<Users className="w-6 h-6" />}
                accent="cyan"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryChart group={group} />
              <ParticipantChart group={group} />
            </div>

            <RecentExpenses group={group} groupId={group.id} />
          </div>
        ) : null}

        {activeTab === 'gastos' ? (
          <div className="space-y-6">
            <ExpenseFilters filters={filters} onChange={setFilters} />
            <div className="bg-surface rounded-2xl border border-border shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  Historial de gastos
                  <span className="text-muted font-normal text-sm ml-2">
                    ({filteredExpenses.length})
                  </span>
                </h2>
                <Button size="sm" onClick={() => setShowExpenseModal(true)}>
                  <Plus className="w-4 h-4" />
                  Agregar
                </Button>
              </div>
              <ExpenseList
                expenses={filteredExpenses}
                group={group}
                onEdit={setEditingExpense}
                onDelete={setDeletingExpense}
              />
            </div>
          </div>
        ) : null}

        {activeTab === 'participantes' ? (
          <ParticipantList
            participants={group.participants}
            onAdd={(name) => {
              addParticipant(group.id, name);
              showToast(`Participante "${name}" agregado`);
            }}
            onEdit={(participantId, name) => {
              updateParticipant(group.id, participantId, name);
              showToast('Participante actualizado');
            }}
            onDelete={setDeletingParticipant}
          />
        ) : null}

        {activeTab === 'resumen' ? <FinancialSummary group={group} /> : null}
      </div>

      <Modal
        isOpen={showExpenseModal}
        onClose={() => setShowExpenseModal(false)}
        title="Registrar gasto"
        size="lg"
      >
        <ExpenseForm
          participants={group.participants}
          onSubmit={handleAddExpense}
          onCancel={() => setShowExpenseModal(false)}
        />
      </Modal>

      <Modal
        isOpen={!!editingExpense}
        onClose={() => setEditingExpense(null)}
        title="Editar gasto"
        size="lg"
      >
        {editingExpense ? (
          <ExpenseForm
            participants={group.participants}
            initialExpense={editingExpense}
            onSubmit={handleEditExpense}
            onCancel={() => setEditingExpense(null)}
          />
        ) : null}
      </Modal>

      <ConfirmDialog
        isOpen={!!deletingExpense}
        onClose={() => setDeletingExpense(null)}
        onConfirm={handleDeleteExpense}
        title="Eliminar gasto"
        message={`¿Eliminar el gasto "${deletingExpense?.description}" por ${deletingExpense ? formatCurrency(deletingExpense.amount) : ''}?`}
        confirmLabel="Eliminar"
      />

      <ConfirmDialog
        isOpen={!!deletingParticipant}
        onClose={() => setDeletingParticipant(null)}
        onConfirm={handleDeleteParticipant}
        title="Eliminar participante"
        message={`¿Eliminar a "${deletingParticipant?.name}"? Sus gastos registrados también se eliminarán.`}
        confirmLabel="Eliminar"
      />

      <Modal
        isOpen={showEditGroup}
        onClose={() => setShowEditGroup(false)}
        title="Editar grupo"
      >
        <GroupForm
          initialName={group.name}
          onSubmit={(name) => {
            updateGroup(group.id, name);
            setShowEditGroup(false);
            showToast('Grupo actualizado');
          }}
          onCancel={() => setShowEditGroup(false)}
          submitLabel="Guardar cambios"
        />
      </Modal>

      <ConfirmDialog
        isOpen={showDeleteGroup}
        onClose={() => setShowDeleteGroup(false)}
        onConfirm={handleDeleteGroup}
        title="Eliminar grupo"
        message={`¿Estás seguro de eliminar "${group.name}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
      />
    </Layout>
  );
}
