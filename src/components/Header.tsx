import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Settings, ArrowLeft } from 'lucide-react';
import { UserProfile } from '../types';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  profile: UserProfile;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ profile, showBack }) => {
  const location = useLocation();
  const isSettings = location.pathname === '/settings';
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      width: '100%', padding: '0.9rem 2rem',
      borderBottom: '1.5px solid var(--color-outline-variant)',
      backgroundColor: 'var(--color-surface)',
      boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
      transition: 'background-color 0.3s, border-color 0.3s',
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        {showBack && (
          <Link
            to="/"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: '3.4rem', height: '3.4rem', borderRadius: '50%',
              color: 'var(--color-on-surface-variant)',
              textDecoration: 'none', transition: 'background-color 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-surface-container-low)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            <ArrowLeft size={20} />
          </Link>
        )}
        <Link
          to="/"
          style={{
            fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.02em',
            color: 'var(--color-primary)', textDecoration: 'none',
          }}
        >
          ⚡ Momentum
        </Link>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>

        {/* Toggle tema */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          aria-label={isDark ? 'Modo claro' : 'Modo oscuro'}
        >
          <span className="toggle-track" />
          <span className="toggle-thumb">
            {isDark ? '🌙' : '☀️'}
          </span>
        </button>

        {/* Settings */}
        <Link
          to="/settings"
          title="Ajustes de perfil"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '3.4rem', height: '3.4rem', borderRadius: '50%',
            color: isSettings ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
            backgroundColor: isSettings ? 'var(--color-surface-container-low)' : 'transparent',
            textDecoration: 'none', transition: 'background-color 0.15s, color 0.15s',
            boxShadow: isSettings ? `0 0 0 2px var(--color-primary)` : 'none',
          }}
          onMouseEnter={e => {
            if (!isSettings) (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-surface-container-low)';
          }}
          onMouseLeave={e => {
            if (!isSettings) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
          }}
        >
          <Settings size={20} />
        </Link>

        {/* Avatar */}
        <Link to="/settings" style={{ display: 'block', textDecoration: 'none' }}>
          <div style={{
            width: '3.6rem', height: '3.6rem', borderRadius: '50%',
            overflow: 'hidden', border: '2px solid var(--color-outline-variant)',
            cursor: 'pointer', transition: 'box-shadow 0.18s',
            flexShrink: 0,
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px var(--color-primary)')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.boxShadow = 'none')}
          >
            <img
              src={profile.avatarUrl}
              alt={`${profile.firstName} ${profile.lastName}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={e => {
                const t = e.currentTarget;
                t.style.display = 'none';
                (t.parentElement as HTMLElement).textContent =
                  `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase();
                (t.parentElement as HTMLElement).style.cssText +=
                  ';display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:700;color:var(--color-primary);background-color:var(--color-surface-container-low)';
              }}
            />
          </div>
        </Link>
      </div>
    </header>
  );
};
