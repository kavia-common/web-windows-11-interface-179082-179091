import React from 'react';
import { useUIStore } from '../state/useUIStore';

// PUBLIC_INTERFACE
export default function SettingsModal() {
  /** Simple modal surface with a few controls for demo. */
  const { state, toggleSettingsModal, setTheme } = useUIStore();

  return (
    <div className="quick-settings" role="dialog" aria-label="Settings modal" style={{ right: '50%', transform: 'translateX(50%)' }}>
      <div className="section row" style={{ justifyContent: 'space-between' }}>
        <strong>Settings</strong>
        <button className="task-btn" onClick={toggleSettingsModal} aria-label="Close settings">✖</button>
      </div>
      <div className="section">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span>Theme</span>
          <div className="row">
            <button className="task-btn" aria-pressed={state.theme === 'light'} onClick={() => setTheme('light')}>Light</button>
            <button className="task-btn" aria-pressed={state.theme === 'dark'} onClick={() => setTheme('dark')}>Dark</button>
          </div>
        </div>
      </div>
      <div className="section">
        <p style={{ color: 'var(--muted)' }}>
          Accent: Ocean Professional (Primary {`#2563EB`}, Accent {`#F59E0B`})
        </p>
      </div>
    </div>
  );
}
