import React from 'react';
import { useUIStore } from '../state/useUIStore';

// PUBLIC_INTERFACE
export default function Notifications() {
  /** Minimal notification center (Action Center). */
  const { toggleNotifications } = useUIStore();

  return (
    <div className="notification-center" role="dialog" aria-label="Notification center">
      <div className="section row" style={{ justifyContent: 'space-between' }}>
        <strong>Notifications</strong>
        <button className="task-btn" onClick={toggleNotifications} aria-label="Close notifications">✖</button>
      </div>
      <div className="section">
        <div style={{ padding: 10, border: 'var(--border)', borderRadius: 10 }}>
          No new notifications.
        </div>
      </div>
    </div>
  );
}
