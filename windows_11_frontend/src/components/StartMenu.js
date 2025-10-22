import React from 'react';
import { useUIStore } from '../state/useUIStore';
import explorerIcon from '../assets/icons/explorer.svg';
import edgeIcon from '../assets/icons/edge.svg';
import settingsIcon from '../assets/icons/settings.svg';

// PUBLIC_INTERFACE
export default function StartMenu() {
  /** Centered Start menu with pinned apps. */
  const { toggleStart, openWindow, focusWindow, toggleSettingsModal } = useUIStore();

  const apps = [
    { id: 'explorer', title: 'File Explorer', icon: explorerIcon },
    { id: 'edge', title: 'Microsoft Edge', icon: edgeIcon },
    { id: 'settings', title: 'Settings', icon: settingsIcon },
  ];

  const openApp = (id) => {
    openWindow(id);
    focusWindow(id);
    toggleStart();
  };

  return (
    <div className="start-menu" role="dialog" aria-label="Start menu">
      <div className="start-header">
        <input
          placeholder="Type here to search"
          style={{ flex: 1, padding: 10, borderRadius: 10, border: 'var(--border)', background: 'transparent', color: 'var(--text)' }}
          onFocus={toggleStart}
        />
      </div>
      <div className="start-grid">
        {apps.map(a => (
          <button key={a.id} className="shortcut" onClick={() => openApp(a.id)} title={a.title} style={{ width: '100%', height: 100 }}>
            <img src={a.icon} alt="" />
            <div className="label">{a.title}</div>
          </button>
        ))}
      </div>
      <div className="start-footer">
        <span style={{ color: 'var(--muted)' }}>Recommended</span>
        <button className="btn" onClick={toggleSettingsModal}>Settings</button>
      </div>
    </div>
  );
}
