import React from 'react';
import { useUIStore } from '../state/useUIStore';

// PUBLIC_INTERFACE
export default function SystemTray() {
  /** Renders Quick Settings and Notification Center panels. */
  const { state, setTheme, toggleQuickSettings } = useUIStore();
  return (
    <>
      {state.quickSettingsOpen && <QuickSettingsPanel theme={state.theme} setTheme={setTheme} onClose={toggleQuickSettings} />}
    </>
  );
}

function QuickSettingsPanel({ theme, setTheme, onClose }) {
  return (
    <div className="quick-settings" role="dialog" aria-label="Quick settings">
      <div className="section row" style={{ justifyContent: 'space-between' }}>
        <strong>Quick Settings</strong>
        <button className="task-btn" onClick={onClose} aria-label="Close quick settings">✖</button>
      </div>
      <div className="section">
        <div className="row">
          <button className="qs-btn">Wi‑Fi</button>
          <button className="qs-btn">Bluetooth</button>
          <button className="qs-btn">Airplane</button>
          <button className="qs-btn">Focus</button>
        </div>
      </div>
      <div className="section">
        <label style={{ display: 'block', marginBottom: 6 }}>Volume</label>
        <input type="range" className="slider" defaultValue={60} />
      </div>
      <div className="section">
        <label style={{ display: 'block', marginBottom: 6 }}>Brightness</label>
        <input type="range" className="slider" defaultValue={70} />
      </div>
      <div className="section row" style={{ justifyContent: 'space-between' }}>
        <span>Theme</span>
        <div className="row">
          <button
            className="task-btn"
            aria-pressed={theme === 'light'}
            onClick={() => setTheme('light')}
          >Light</button>
          <button
            className="task-btn"
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme('dark')}
          >Dark</button>
        </div>
      </div>
    </div>
  );
}
