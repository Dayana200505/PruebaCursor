import { Pencil, Trash2, UserPlus, Users } from 'lucide-react';
import { useState } from 'react';
import type { Participant } from '../../types';
import { Card, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { EmptyState } from '../ui/EmptyState';
import { Modal } from '../ui/Modal';

interface ParticipantListProps {
  participants: Participant[];
  onAdd: (name: string) => void;
  onEdit: (id: string, name: string) => void;
  onDelete: (participant: Participant) => void;
}

export function ParticipantList({
  participants,
  onAdd,
  onEdit,
  onDelete,
}: ParticipantListProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingParticipant, setEditingParticipant] = useState<Participant | null>(null);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const resetForm = () => {
    setName('');
    setError('');
    setEditingParticipant(null);
  };

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('El nombre es obligatorio');
      return;
    }
    if (participants.some((p) => p.name.toLowerCase() === trimmed.toLowerCase() && p.id !== editingParticipant?.id)) {
      setError('Ya existe un participante con ese nombre');
      return;
    }

    if (editingParticipant) {
      onEdit(editingParticipant.id, trimmed);
      setShowAddModal(false);
      resetForm();
    } else {
      onAdd(trimmed);
      setShowAddModal(false);
      resetForm();
    }
  };

  const openEdit = (participant: Participant) => {
    setEditingParticipant(participant);
    setName(participant.name);
    setShowAddModal(true);
  };

  const openAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  return (
    <>
      <Card>
        <CardHeader
          title="Participantes"
          subtitle={`${participants.length} integrante${participants.length !== 1 ? 's' : ''}`}
          action={
            <Button size="sm" onClick={openAdd}>
              <UserPlus className="w-4 h-4" />
              Agregar
            </Button>
          }
        />

        {participants.length === 0 ? (
          <EmptyState
            icon={<Users className="w-8 h-8" />}
            title="Sin participantes"
            description="Agrega las personas que compartirán los gastos de este evento."
            action={
              <Button size="sm" onClick={openAdd}>
                <UserPlus className="w-4 h-4" />
                Agregar participante
              </Button>
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {participants.map((participant, index) => (
              <li
                key={participant.id}
                className="flex items-center justify-between py-3 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold text-sm">
                    {participant.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-slate-900">{participant.name}</span>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEdit(participant)}
                    aria-label={`Editar ${participant.name}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(participant)}
                    aria-label={`Eliminar ${participant.name}`}
                  >
                    <Trash2 className="w-4 h-4 text-rose-500" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          resetForm();
        }}
        title={editingParticipant ? 'Editar participante' : 'Nuevo participante'}
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="Nombre"
            placeholder="Nombre del participante"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            error={error}
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setShowAddModal(false);
                resetForm();
              }}
            >
              Cancelar
            </Button>
            <Button className="flex-1" onClick={handleSubmit}>
              {editingParticipant ? 'Guardar' : 'Agregar'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
