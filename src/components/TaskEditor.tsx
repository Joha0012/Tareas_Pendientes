import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Flag, Tag } from 'lucide-react';
import { Task, Priority } from '../types';
import { motion } from 'motion/react';

interface TaskEditorProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: 'var(--color-surface)',
  border: '1.5px solid var(--color-outline-variant)',
  borderRadius: '0.8rem',
  padding: '0.9rem 1.4rem',
  fontSize: '1.55rem',
  fontFamily: 'inherit',
  color: 'var(--color-on-surface)',
  outline: 'none',
  transition: 'border-color 0.18s, box-shadow 0.18s',
  boxSizing: 'border-box' as const,
};

const labelStyle: React.CSSProperties = {
  fontSize: '1.15rem', fontWeight: 700,
  letterSpacing: '0.07em', textTransform: 'uppercase' as const,
  color: 'var(--color-on-surface-variant)',
  display: 'flex', alignItems: 'center', gap: '0.4rem',
  marginBottom: '0.6rem',
};

const PRIORITY_CONFIG = {
  low:  { label: 'Baja', emoji: '🟡', activeBg: '#f59e0b', activeBorder: '#f59e0b' },
  high: { label: 'Alta', emoji: '🔴', activeBg: 'var(--color-primary)', activeBorder: 'var(--color-primary)' },
};

export const TaskEditor: React.FC<TaskEditorProps> = ({ tasks, setTasks }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [titleError, setTitleError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = tasks.find(t => t.id === id);
    if (existing) setTask({ ...existing });
    else navigate('/');
  }, [id, tasks, navigate]);

  const handleSave = () => {
    if (!task) return;
    if (!task.title.trim()) { setTitleError('El título es obligatorio.'); return; }
    setTasks(prev => prev.map(t => t.id === task.id ? { ...task, title: task.title.trim() } : t));
    setSaved(true);
    setTimeout(() => navigate('/'), 700);
  };

  if (!task) return null;

  return (
    <main style={{ maxWidth: '120rem', margin: '0 auto', padding: '3.2rem 2.4rem 4rem' }}>
      <motion.div
        style={{ maxWidth: '72rem', margin: '0 auto' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Back */}
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            fontSize: '1.4rem', color: 'var(--color-on-surface-variant)',
            background: 'none', border: 'none', cursor: 'pointer',
            padding: 0, marginBottom: '2rem', fontFamily: 'inherit',
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-on-surface)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-on-surface-variant)')}
        >
          <ArrowLeft size={18} /> Volver al tablero
        </button>

        <div className="card" style={{ padding: '2.8rem', display: 'flex', flexDirection: 'column', gap: '2.4rem' }}>
          <h1 className="text-headline-lg" style={{ color: 'var(--color-on-surface)', margin: 0 }}>
            Editar Tarea
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Título */}
            <div>
              <label style={labelStyle} htmlFor="edit-title">
                Título <span style={{ color: '#ef4444', textTransform: 'none', fontWeight: 400 }}>*</span>
              </label>
              <input
                id="edit-title"
                type="text"
                value={task.title}
                onChange={e => { setTask({ ...task, title: e.target.value }); if (titleError) setTitleError(''); }}
                style={titleError ? { ...inputStyle, borderColor: '#ef4444', boxShadow: '0 0 0 3px rgba(239,68,68,0.15)' } : inputStyle}
                onFocus={e => { if (!titleError) { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}}
                onBlur={e => { if (!titleError) { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}}
              />
              {titleError && <p style={{ fontSize: '1.2rem', color: '#ef4444', margin: '0.4rem 0 0' }}>{titleError}</p>}
            </div>

            {/* Descripción */}
            <div>
              <label style={labelStyle} htmlFor="edit-desc">Descripción</label>
              <textarea
                id="edit-desc"
                rows={4}
                value={task.description}
                onChange={e => setTask({ ...task, description: e.target.value })}
                placeholder="Añade detalles sobre esta tarea..."
                style={{ ...inputStyle, resize: 'vertical', minHeight: '11rem' }}
                onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}
                onBlur={e => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}
              />
            </div>

            {/* Proyecto + Prioridad */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.6rem' }}>
              <div>
                <label style={labelStyle} htmlFor="edit-project"><Tag size={12} /> Proyecto</label>
                <input
                  id="edit-project"
                  type="text"
                  value={task.project}
                  onChange={e => setTask({ ...task, project: e.target.value })}
                  placeholder="ej: Marketing..."
                  style={inputStyle}
                  onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}
                />
              </div>
              <div>
                <label style={labelStyle}><Flag size={12} /> Prioridad</label>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  {(Object.entries(PRIORITY_CONFIG) as [Priority, typeof PRIORITY_CONFIG.low][]).map(([key, cfg]) => {
                    const active = task.priority === key;
                    return (
                      <button key={key} type="button" onClick={() => setTask({ ...task, priority: key })}
                        style={{
                          flex: 1, padding: '0.9rem 0.6rem', borderRadius: '0.8rem',
                          border: `2px solid ${active ? cfg.activeBorder : 'var(--color-outline-variant)'}`,
                          background: active ? cfg.activeBg : 'transparent',
                          color: active ? '#fff' : 'var(--color-on-surface-variant)',
                          fontSize: '1.4rem', fontWeight: 600, cursor: 'pointer',
                          transition: 'all 0.15s', fontFamily: 'inherit',
                        }}
                      >
                        {cfg.emoji} {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Completado */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '1.2rem',
              padding: '1.2rem 1.6rem', borderRadius: '0.8rem',
              background: 'var(--color-surface-container-low)',
              border: '1.5px solid var(--color-outline-variant)',
            }}>
              <input
                id="edit-completed"
                type="checkbox"
                checked={task.completed}
                onChange={e => setTask({ ...task, completed: e.target.checked })}
                style={{ width: '1.8rem', height: '1.8rem', cursor: 'pointer', accentColor: 'var(--color-primary)' }}
              />
              <label htmlFor="edit-completed" style={{ fontSize: '1.5rem', color: 'var(--color-on-surface)', cursor: 'pointer', userSelect: 'none' }}>
                Marcar tarea como completada
              </label>
            </div>
          </div>

          {/* Footer */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', paddingTop: '1.6rem', borderTop: '1.5px solid var(--color-outline-variant)', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '0.9rem 2rem', borderRadius: '0.8rem',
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
              id="btn-save-task"
              onClick={handleSave}
              disabled={saved}
              className="btn-primary"
            >
              <Save size={17} />
              {saved ? 'Guardado ✓' : 'Guardar Cambios'}
            </button>
          </div>
        </div>
      </motion.div>
    </main>
  );
};
