import React, { useState } from 'react';
import { Plus, Tag, Flag } from 'lucide-react';
import { Modal } from './Modal';
import { Task, Priority } from '../types';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: Task) => void;
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: 'var(--color-surface)',
  border: '1.5px solid var(--color-outline-variant)',
  borderRadius: '0.8rem',
  padding: '0.9rem 1.4rem',
  fontSize: '1.5rem',
  fontFamily: 'inherit',
  color: 'var(--color-on-surface)',
  outline: 'none',
  transition: 'border-color 0.18s, box-shadow 0.18s',
  boxSizing: 'border-box',
};

const inputErrorStyle: React.CSSProperties = {
  ...inputStyle,
  borderColor: '#ef4444',
  boxShadow: '0 0 0 3px rgba(239,68,68,0.15)',
};

const labelStyle: React.CSSProperties = {
  fontSize: '1.15rem',
  fontWeight: 700,
  letterSpacing: '0.07em',
  textTransform: 'uppercase' as const,
  color: 'var(--color-on-surface-variant)',
  display: 'flex',
  alignItems: 'center',
  gap: '0.4rem',
  marginBottom: '0.6rem',
};

export const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [project, setProject] = useState('');
  const [priority, setPriority] = useState<Priority>('low');
  const [titleError, setTitleError] = useState('');

  const handleClose = () => {
    setTitle(''); setDescription(''); setProject('');
    setPriority('low'); setTitleError('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setTitleError('El título es obligatorio.'); return; }
    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
      priority,
      project: project.trim() || 'General',
      createdAt: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }),
    });
    handleClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Nueva Tarea" maxWidth="540px">
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>

        {/* Título */}
        <div>
          <label style={labelStyle}>
            <span>Título</span>
            <span style={{ color: '#ef4444', textTransform: 'none', fontWeight: 400 }}>*</span>
          </label>
          <input
            autoFocus
            type="text"
            placeholder="¿Qué necesitas hacer?"
            value={title}
            onChange={e => { setTitle(e.target.value); if (titleError) setTitleError(''); }}
            style={titleError ? inputErrorStyle : inputStyle}
            onFocus={e => { if (!titleError) e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
            onBlur={e => { e.currentTarget.style.boxShadow = ''; e.currentTarget.style.borderColor = titleError ? '#ef4444' : 'var(--color-outline-variant)'; }}
          />
          {titleError && <p style={{ fontSize: '1.2rem', color: '#ef4444', marginTop: '0.4rem' }}>{titleError}</p>}
        </div>

        {/* Descripción */}
        <div>
          <label style={labelStyle}>Descripción</label>
          <textarea
            placeholder="Añade detalles opcionales..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            style={{ ...inputStyle, resize: 'vertical', minHeight: '8rem' }}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}
          />
        </div>

        {/* Proyecto + Prioridad */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4rem' }}>
          <div>
            <label style={labelStyle}><Tag size={11} /> Proyecto</label>
            <input
              type="text"
              placeholder="ej: Marketing..."
              value={project}
              onChange={e => setProject(e.target.value)}
              style={inputStyle}
              onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}
            />
          </div>
          <div>
            <label style={labelStyle}><Flag size={11} /> Prioridad</label>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              {(['low', 'high'] as Priority[]).map(p => {
                const active = priority === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    style={{
                      flex: 1, padding: '0.8rem 0.6rem', borderRadius: '0.8rem',
                      border: `2px solid ${active ? (p === 'high' ? 'var(--color-primary)' : '#f59e0b') : 'var(--color-outline-variant)'}`,
                      background: active ? (p === 'high' ? 'var(--color-primary)' : '#f59e0b') : 'transparent',
                      color: active ? '#fff' : 'var(--color-on-surface-variant)',
                      fontSize: '1.4rem', fontWeight: 600, cursor: 'pointer',
                      transition: 'all 0.15s', fontFamily: 'inherit',
                    }}
                  >
                    {p === 'low' ? '🟡 Baja' : '🔴 Alta'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separador */}
        <div style={{ height: '1px', background: 'var(--color-outline-variant)' }} />

        {/* Botones */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            type="button"
            onClick={handleClose}
            style={{
              flex: 1, padding: '0.9rem 1.6rem', borderRadius: '0.8rem',
              border: '1.5px solid var(--color-outline-variant)',
              background: 'transparent', color: 'var(--color-on-surface-variant)',
              fontSize: '1.5rem', fontWeight: 600, cursor: 'pointer',
              transition: 'background-color 0.15s', fontFamily: 'inherit',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-surface-container-low)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            Cancelar
          </button>
          <button
            type="submit"
            style={{
              flex: 1, padding: '0.9rem 1.6rem', borderRadius: '0.8rem',
              border: 'none', background: 'var(--color-primary)', color: '#fff',
              fontSize: '1.5rem', fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
              transition: 'background-color 0.15s, transform 0.1s',
              boxShadow: '0 1px 4px rgba(0,0,0,0.2)', fontFamily: 'inherit',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-primary-container)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-primary)')}
            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Plus size={17} />
            Añadir Tarea
          </button>
        </div>
      </form>
    </Modal>
  );
};
