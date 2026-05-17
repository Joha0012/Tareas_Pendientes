/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { TaskEditor } from './components/TaskEditor';
import { ProfileSettings } from './components/ProfileSettings';
import { ThemeProvider } from './context/ThemeContext';
import { Task, UserProfile } from './types';

const DEFAULT_PROFILE: UserProfile = {
  firstName: 'Ana',
  lastName: 'García',
  avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
};

const DEFAULT_TASKS: Task[] = [
  {
    id: '1',
    title: 'Revisar los diseños finales de UI',
    description: 'Revisar los últimos exports de Figma y verificar que todos los componentes siguen las nuevas guías de marca.',
    completed: false,
    priority: 'high',
    project: 'Marketing',
    createdAt: '24 oct',
  },
  {
    id: '2',
    title: 'Preparar la presentación del Q3',
    description: 'Resumir los logros y métricas del tercer trimestre.',
    completed: true,
    priority: 'high',
    project: 'Interno',
    createdAt: '23 oct',
  },
  {
    id: '3',
    title: 'Llamar al cliente sobre cambios de alcance',
    description: 'Hablar sobre los nuevos requisitos del proyecto de la app móvil.',
    completed: false,
    priority: 'low',
    project: 'App Móvil',
    createdAt: '22 oct',
  },
];

function AppContent() {
  const location = useLocation();

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('momentum_profile');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch { return DEFAULT_PROFILE; }
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('momentum_tasks');
      return saved ? JSON.parse(saved) : DEFAULT_TASKS;
    } catch { return DEFAULT_TASKS; }
  });

  useEffect(() => {
    localStorage.setItem('momentum_tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background)', display: 'flex', flexDirection: 'column', transition: 'background-color 0.3s' }}>
      <Header profile={profile} showBack={location.pathname !== '/'} />
      <Routes>
        <Route path="/"         element={<Dashboard tasks={tasks} setTasks={setTasks} />} />
        <Route path="/edit/:id" element={<TaskEditor tasks={tasks} setTasks={setTasks} />} />
        <Route path="/settings" element={<ProfileSettings profile={profile} setProfile={setProfile} />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
