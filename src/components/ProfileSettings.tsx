import React, { useState } from 'react';
import { Camera, Save, CheckCircle2, User } from 'lucide-react';
import { UserProfile } from '../types';
import { Modal } from './Modal';

interface ProfileSettingsProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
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
  boxSizing: 'border-box' as const,
};

const labelStyle: React.CSSProperties = {
  fontSize: '1.15rem', fontWeight: 700,
  letterSpacing: '0.07em', textTransform: 'uppercase' as const,
  color: 'var(--color-on-surface-variant)',
  display: 'block', marginBottom: '0.6rem',
};

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ profile, setProfile }) => {
  const [local, setLocal] = useState<UserProfile>({ ...profile });
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [saved, setSaved] = useState(false);

  const isDirty =
    local.firstName !== profile.firstName ||
    local.lastName  !== profile.lastName  ||
    local.avatarUrl !== profile.avatarUrl;

  const handleSaveConfirm = () => {
    setProfile({ ...local });
    localStorage.setItem('momentum_profile', JSON.stringify(local));
    setIsConfirmOpen(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <main style={{ maxWidth: '120rem', margin: '0 auto', padding: '3.2rem 2.4rem 4rem', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: '60rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <h1 className="text-headline-lg" style={{ color: 'var(--color-on-surface)', margin: 0 }}>
              Ajustes de Perfil
            </h1>
            {saved && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.35rem', color: '#16a34a', fontWeight: 600 }}>
                <CheckCircle2 size={16} /> Guardado correctamente
              </span>
            )}
          </div>

          <div className="card" style={{ padding: '2.4rem', display: 'flex', flexDirection: 'column', gap: '2.4rem' }}>

            {/* Avatar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem', paddingBottom: '2rem', borderBottom: '1.5px solid var(--color-outline-variant)' }}>
              <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{
                    width: '9rem', height: '9rem', borderRadius: '50%',
                    overflow: 'hidden', border: '2px solid var(--color-outline-variant)',
                    backgroundColor: 'var(--color-surface-container-low)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {!avatarError && local.avatarUrl ? (
                      <img
                        src={local.avatarUrl} alt="Avatar"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        onError={() => setAvatarError(true)}
                      />
                    ) : (
                      <User size={36} style={{ color: 'var(--color-on-surface-variant)' }} />
                    )}
                  </div>
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: '2.6rem', height: '2.6rem', borderRadius: '50%',
                    background: 'var(--color-surface-container)',
                    border: '1.5px solid var(--color-outline-variant)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                  }}>
                    <Camera size={14} style={{ color: 'var(--color-on-surface-variant)' }} />
                  </div>
                </div>

                <div style={{ flex: 1, minWidth: '20rem' }}>
                  <label style={labelStyle} htmlFor="avatar-url">URL de imagen de avatar</label>
                  <input
                    id="avatar-url"
                    type="url"
                    placeholder="https://ejemplo.com/foto.jpg"
                    value={local.avatarUrl}
                    onChange={e => { setLocal({ ...local, avatarUrl: e.target.value }); setAvatarError(false); }}
                    style={inputStyle}
                    onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}
                    onBlur={e => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}
                  />
                  <p style={{ fontSize: '1.25rem', color: 'var(--color-on-surface-variant)', margin: '0.4rem 0 0' }}>
                    Pega la URL de una imagen pública.
                  </p>
                </div>
              </div>
            </div>

            {/* Nombre */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.6rem' }}>
              <div>
                <label style={labelStyle} htmlFor="first-name">Nombre</label>
                <input id="first-name" style={inputStyle} value={local.firstName}
                  placeholder="Tu nombre"
                  onChange={e => setLocal({ ...local, firstName: e.target.value })}
                  onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}
                />
              </div>
              <div>
                <label style={labelStyle} htmlFor="last-name">Apellidos</label>
                <input id="last-name" style={inputStyle} value={local.lastName}
                  placeholder="Tus apellidos"
                  onChange={e => setLocal({ ...local, lastName: e.target.value })}
                  onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-primary) 20%, transparent)'; }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = ''; }}
                />
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.6rem', borderTop: '1.5px solid var(--color-outline-variant)', flexWrap: 'wrap', gap: '1rem' }}>
              <button
                onClick={() => { setLocal({ ...profile }); setAvatarError(false); }}
                disabled={!isDirty}
                style={{
                  fontSize: '1.4rem', fontWeight: 500,
                  color: isDirty ? 'var(--color-on-surface-variant)' : 'var(--color-outline)',
                  background: 'none', border: 'none', cursor: isDirty ? 'pointer' : 'not-allowed',
                  padding: 0, transition: 'color 0.15s', fontFamily: 'inherit',
                }}
                onMouseEnter={e => { if (isDirty) e.currentTarget.style.color = 'var(--color-on-surface)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = isDirty ? 'var(--color-on-surface-variant)' : 'var(--color-outline)'; }}
              >
                Descartar cambios
              </button>
              <button
                id="btn-save-profile"
                onClick={() => setIsConfirmOpen(true)}
                disabled={!isDirty}
                className="btn-primary"
              >
                <Save size={17} /> Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Modal de confirmación */}
      <Modal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} title="Guardar Cambios" maxWidth="420px">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.4rem', padding: '0.4rem 0' }}>
            <div style={{
              width: '6.4rem', height: '6.4rem', borderRadius: '50%',
              background: 'color-mix(in srgb, var(--color-primary) 12%, transparent)',
              border: '2px solid color-mix(in srgb, var(--color-primary) 22%, transparent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Save size={26} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <p style={{ fontSize: '1.6rem', fontWeight: 600, color: 'var(--color-on-surface)', margin: 0 }}>
                ¿Guardar los cambios del perfil?
              </p>
              <p style={{ fontSize: '1.4rem', color: 'var(--color-on-surface-variant)', margin: 0, lineHeight: 1.5 }}>
                Se actualizarán tu nombre y avatar en la aplicación.
              </p>
            </div>
          </div>

          <div style={{ height: '1px', background: 'var(--color-outline-variant)' }} />

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={() => setIsConfirmOpen(false)}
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
              id="btn-confirm-save-profile"
              onClick={handleSaveConfirm}
              className="btn-primary"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              <CheckCircle2 size={17} /> Sí, guardar
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
