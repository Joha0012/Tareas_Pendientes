import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Check, Edit2, Trash2, ClipboardList, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Task } from '../types';
import { AddTaskModal } from './AddTaskModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';

interface DashboardProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

type FilterType = 'all' | 'pending' | 'completed';

export const Dashboard: React.FC<DashboardProps> = ({ tasks, setTasks }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterType>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'pending':   return tasks.filter(t => !t.completed);
      case 'completed': return tasks.filter(t => t.completed);
      default:          return tasks;
    }
  }, [tasks, filter]);

  const stats = useMemo(() => {
    const total     = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending   = total - completed;
    const progress  = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pending, progress };
  }, [tasks]);

  const handleAddTask = (task: Task) => setTasks(prev => [task, ...prev]);
  const toggleTask    = (id: string) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const handleDelete  = () => { if (!deleteTarget) return; setTasks(prev => prev.filter(t => t.id !== deleteTarget.id)); setDeleteTarget(null); };

  const filterTabs: { key: FilterType; label: string; count: number }[] = [
    { key: 'all',       label: 'Todas',       count: stats.total },
    { key: 'pending',   label: 'Pendientes',  count: stats.pending },
    { key: 'completed', label: 'Completadas', count: stats.completed },
  ];

  return (
    <>
      <main style={{ maxWidth: '120rem', margin: '0 auto', padding: '3.2rem 2.4rem 4rem', display: 'flex', flexDirection: 'column', gap: '2.8rem' }}>

        {/* ── Top row ── */}
        <section style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.6rem' }}>

            {/* Header card */}
            <div className="card" style={{ padding: '2rem 2.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.2rem', marginBottom: '1.6rem' }}>
                <div>
                  <h1 className="text-headline-sm" style={{ color: 'var(--color-on-surface)', margin: '0 0 0.4rem' }}>
                    ¿En qué te vas a enfocar hoy?
                  </h1>
                  <p style={{ fontSize: '1.4rem', color: 'var(--color-on-surface-variant)', margin: 0 }}>
                    Tienes <strong style={{ color: 'var(--color-primary)' }}>{stats.pending}</strong> tarea{stats.pending !== 1 ? 's' : ''} pendiente{stats.pending !== 1 ? 's' : ''}.
                  </p>
                </div>
                <button
                  id="btn-add-task"
                  onClick={() => setIsAddModalOpen(true)}
                  className="btn-primary"
                >
                  <Plus size={17} /> Nueva Tarea
                </button>
              </div>

              {/* Filtros */}
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                {filterTabs.map(({ key, label, count }) => {
                  const active = filter === key;
                  return (
                    <button
                      key={key}
                      id={`filter-${key}`}
                      onClick={() => setFilter(key)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.5rem 1.4rem', borderRadius: '9999px',
                        border: `1.5px solid ${active ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`,
                        background: active ? 'var(--color-primary)' : 'transparent',
                        color: active ? '#fff' : 'var(--color-on-surface-variant)',
                        fontSize: '1.35rem', fontWeight: 600, cursor: 'pointer',
                        transition: 'all 0.15s', fontFamily: 'inherit',
                        boxShadow: active ? '0 1px 4px rgba(0,0,0,0.2)' : 'none',
                      }}
                    >
                      {label}
                      <span style={{
                        fontSize: '1.1rem', fontWeight: 700,
                        backgroundColor: active ? 'rgba(255,255,255,0.25)' : 'var(--color-surface-container-high)',
                        color: active ? '#fff' : 'var(--color-on-surface-variant)',
                        borderRadius: '9999px', padding: '0 0.6rem', minWidth: '2rem', textAlign: 'center',
                        transition: 'all 0.15s',
                      }}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progress card */}
            <div className="card" style={{ padding: '1.8rem 2.4rem' }}>
              <p className="text-label-md" style={{ color: 'var(--color-on-surface-variant)', margin: '0 0 1.2rem' }}>Progreso Diario</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                {/* SVG circular */}
                <div style={{ position: 'relative', width: '6.4rem', height: '6.4rem', flexShrink: 0 }}>
                  <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                    <circle cx="18" cy="18" r="14" fill="none" stroke="var(--color-surface-container-high)" strokeWidth="3.5" />
                    <circle cx="18" cy="18" r="14" fill="none"
                      stroke="var(--color-primary)" strokeWidth="3.5"
                      strokeDasharray={`${stats.progress * 0.88} 88`}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-dasharray 0.6s ease' }}
                    />
                  </svg>
                  <span style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-primary)',
                  }}>
                    {stats.progress}%
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '1.6rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.35rem', color: 'var(--color-on-surface-variant)' }}>
                    <CheckCircle2 size={15} style={{ color: 'var(--color-primary)' }} />
                    {stats.completed} completadas
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.35rem', color: 'var(--color-on-surface-variant)' }}>
                    <Clock size={15} style={{ color: 'var(--color-secondary-container)' }} />
                    {stats.pending} pendientes
                  </div>
                </div>
              </div>
              {/* Bar */}
              <div style={{ height: '0.6rem', borderRadius: '9999px', backgroundColor: 'var(--color-surface-container-high)', overflow: 'hidden', marginTop: '1.4rem' }}>
                <div style={{
                  height: '100%', borderRadius: '9999px',
                  backgroundColor: 'var(--color-primary)',
                  width: `${stats.progress}%`,
                  transition: 'width 0.6s ease',
                }} />
              </div>
            </div>
          </div>
        </section>

        {/* ── Task list ── */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <AnimatePresence mode="popLayout">
            {filteredTasks.map(task => (
              <motion.div
                layout key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.16 }}
              >
                <div
                  className="card"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    gap: '1.2rem', padding: '1.4rem 1.8rem',
                    opacity: task.completed ? 0.72 : 1,
                    cursor: 'default',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-primary)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-outline-variant)')}
                >
                  {/* Check + title */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flex: 1, minWidth: 0 }}>
                    <button
                      id={`toggle-${task.id}`}
                      onClick={() => toggleTask(task.id)}
                      aria-label={task.completed ? 'Marcar pendiente' : 'Marcar completada'}
                      style={{
                        width: '2.4rem', height: '2.4rem', borderRadius: '50%', flexShrink: 0,
                        border: `2px solid ${task.completed ? 'var(--color-primary)' : 'var(--color-outline)'}`,
                        background: task.completed ? 'var(--color-primary)' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => { if (!task.completed) e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
                      onMouseLeave={e => { if (!task.completed) e.currentTarget.style.borderColor = 'var(--color-outline)'; }}
                    >
                      {task.completed && <Check size={13} strokeWidth={3} style={{ color: '#fff' }} />}
                    </button>

                    <div style={{ minWidth: 0 }}>
                      <span style={{
                        fontSize: '1.5rem', fontWeight: 500, display: 'block',
                        color: task.completed ? 'var(--color-on-surface-variant)' : 'var(--color-on-surface)',
                        textDecoration: task.completed ? 'line-through' : 'none',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {task.title}
                      </span>
                      {task.description && (
                        <span style={{
                          fontSize: '1.25rem', color: 'var(--color-on-surface-variant)',
                          display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }}>
                          {task.description}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Badges + actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      {task.project && (
                        <span style={{
                          fontSize: '1.15rem', padding: '0.2rem 0.8rem', borderRadius: '9999px',
                          background: 'var(--color-surface-container)', border: '1px solid var(--color-outline-variant)',
                          color: 'var(--color-on-surface-variant)', fontWeight: 500,
                          display: 'none',
                        }}
                        className="badge-project"
                        >
                          {task.project}
                        </span>
                      )}
                      <span style={{
                        fontSize: '1.15rem', padding: '0.2rem 0.8rem', borderRadius: '9999px',
                        background: task.priority === 'high' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)',
                        border: `1px solid ${task.priority === 'high' ? 'rgba(239,68,68,0.25)' : 'rgba(245,158,11,0.25)'}`,
                        color: task.priority === 'high' ? '#dc2626' : '#b45309',
                        fontWeight: 600,
                      }}>
                        {task.priority === 'high' ? '🔴 Alta' : '🟡 Baja'}
                      </span>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        id={`edit-${task.id}`}
                        onClick={() => navigate(`/edit/${task.id}`)}
                        title="Editar"
                        style={{
                          width: '3.2rem', height: '3.2rem', borderRadius: '50%',
                          border: 'none', background: 'transparent',
                          color: 'var(--color-on-surface-variant)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', transition: 'background-color 0.15s, color 0.15s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--color-surface-container-high)'; e.currentTarget.style.color = 'var(--color-secondary-container)'; }}
                        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-on-surface-variant)'; }}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        id={`delete-${task.id}`}
                        onClick={() => setDeleteTarget(task)}
                        title="Eliminar"
                        style={{
                          width: '3.2rem', height: '3.2rem', borderRadius: '50%',
                          border: 'none', background: 'transparent',
                          color: 'var(--color-on-surface-variant)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', transition: 'background-color 0.15s, color 0.15s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#ef4444'; }}
                        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-on-surface-variant)'; }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredTasks.length === 0 && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem', padding: '5rem 2rem', color: 'var(--color-on-surface-variant)' }}
              >
                <ClipboardList size={48} style={{ opacity: 0.3 }} />
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '1.6rem', fontWeight: 600, margin: '0 0 0.4rem' }}>
                    {filter === 'all' ? 'No tienes tareas todavía.'
                      : filter === 'pending' ? '¡No hay tareas pendientes!'
                      : '¡Aún no has completado ninguna tarea!'}
                  </p>
                  {filter === 'all' && (
                    <p style={{ fontSize: '1.4rem', margin: 0 }}>Pulsa <strong>Nueva Tarea</strong> para empezar.</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <AddTaskModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddTask} />
      <DeleteConfirmModal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} taskTitle={deleteTarget?.title ?? ''} />

      <style>{`
        @media (min-width: 640px) { .badge-project { display: inline-block !important; } }
      `}</style>
    </>
  );
};
