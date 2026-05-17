import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { Modal } from './Modal';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  taskTitle: string;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  taskTitle,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Eliminar Tarea" maxWidth="440px">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* Icono + mensaje */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.4rem', padding: '0.4rem 0' }}>
          <div style={{
            width: '6.4rem', height: '6.4rem', borderRadius: '50%',
            background: 'rgba(239,68,68,0.1)', border: '2px solid rgba(239,68,68,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <AlertTriangle size={28} style={{ color: '#ef4444' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <p style={{ fontSize: '1.6rem', fontWeight: 600, color: 'var(--color-on-surface)', margin: 0 }}>
              ¿Eliminar esta tarea?
            </p>
            <p style={{ fontSize: '1.4rem', color: 'var(--color-on-surface-variant)', margin: 0, lineHeight: 1.5 }}>
              <span style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>"{taskTitle}"</span>
              {' '}se eliminará permanentemente y no podrá recuperarse.
            </p>
          </div>
        </div>

        {/* Separador */}
        <div style={{ height: '1px', background: 'var(--color-outline-variant)' }} />

        {/* Botones */}
        <div style={{ display: 'flex', gap: '1rem', flexDirection: 'row' }}>
          <button
            onClick={onClose}
            style={{
              flex: 1, padding: '0.9rem 1.6rem', borderRadius: '0.8rem',
              border: '1.5px solid var(--color-outline-variant)',
              background: 'transparent', color: 'var(--color-on-surface-variant)',
              fontSize: '1.5rem', fontWeight: 600, cursor: 'pointer',
              transition: 'background-color 0.15s',
              fontFamily: 'inherit',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-surface-container-low)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            style={{
              flex: 1, padding: '0.9rem 1.6rem', borderRadius: '0.8rem',
              border: 'none', background: '#ef4444', color: '#ffffff',
              fontSize: '1.5rem', fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
              transition: 'background-color 0.15s, transform 0.1s',
              boxShadow: '0 1px 4px rgba(239,68,68,0.35)',
              fontFamily: 'inherit',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#dc2626')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#ef4444')}
            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Trash2 size={16} />
            Sí, eliminar
          </button>
        </div>
      </div>
    </Modal>
  );
};
