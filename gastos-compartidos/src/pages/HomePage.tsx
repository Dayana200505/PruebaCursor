import { Plus, Sparkles, Users } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GroupCard } from '../components/groups/GroupCard';
import { GroupForm } from '../components/groups/GroupForm';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import type { Group } from '../types';

export function HomePage() {
  const { groups, createGroup, updateGroup, deleteGroup, loadDemoData } = useApp();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);
  const [deletingGroup, setDeletingGroup] = useState<Group | null>(null);

  const handleCreate = (name: string) => {
    const group = createGroup(name);
    setShowCreateModal(false);
    showToast(`Grupo "${name}" creado correctamente`);
    navigate(`/grupo/${group.id}`);
  };

  const handleEdit = (name: string) => {
    if (!editingGroup) return;
    updateGroup(editingGroup.id, name);
    setEditingGroup(null);
    showToast('Grupo actualizado');
  };

  const handleDelete = () => {
    if (!deletingGroup) return;
    deleteGroup(deletingGroup.id);
    showToast(`Grupo "${deletingGroup.name}" eliminado`);
    setDeletingGroup(null);
  };

  const handleLoadDemo = () => {
    loadDemoData();
    showToast('Datos de ejemplo cargados', 'info');
  };

  return (
    <Layout>
      <div className="animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Mis grupos
            </h1>
            <p className="text-muted mt-1">
              Organiza y divide gastos de eventos con amigos y familia
            </p>
          </div>
          <div className="flex gap-2">
            {groups.length === 0 ? (
              <Button variant="secondary" onClick={handleLoadDemo}>
                <Sparkles className="w-4 h-4" />
                Ver ejemplo
              </Button>
            ) : null}
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              Nuevo grupo
            </Button>
          </div>
        </div>

        {groups.length === 0 ? (
          <EmptyState
            icon={<Users className="w-8 h-8" />}
            title="No tienes grupos aún"
            description="Crea un grupo para empezar a registrar gastos compartidos de reuniones, viajes, cenas y más."
            action={
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={() => setShowCreateModal(true)}>
                  <Plus className="w-4 h-4" />
                  Crear mi primer grupo
                </Button>
                <Button variant="secondary" onClick={handleLoadDemo}>
                  <Sparkles className="w-4 h-4" />
                  Cargar ejemplo
                </Button>
              </div>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {groups.map((group, index) => (
              <div
                key={group.id}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <GroupCard
                  group={group}
                  onEdit={setEditingGroup}
                  onDelete={setDeletingGroup}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Nuevo grupo"
      >
        <GroupForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreateModal(false)}
        />
      </Modal>

      <Modal
        isOpen={!!editingGroup}
        onClose={() => setEditingGroup(null)}
        title="Editar grupo"
      >
        {editingGroup ? (
          <GroupForm
            initialName={editingGroup.name}
            onSubmit={handleEdit}
            onCancel={() => setEditingGroup(null)}
            submitLabel="Guardar cambios"
          />
        ) : null}
      </Modal>

      <ConfirmDialog
        isOpen={!!deletingGroup}
        onClose={() => setDeletingGroup(null)}
        onConfirm={handleDelete}
        title="Eliminar grupo"
        message={`¿Estás seguro de eliminar "${deletingGroup?.name}"? Se borrarán todos los participantes y gastos asociados.`}
        confirmLabel="Eliminar"
      />
    </Layout>
  );
}
