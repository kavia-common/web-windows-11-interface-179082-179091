import React from 'react';
import Shortcut from './Shortcut';
import { useUIStore } from '../state/useUIStore';
import explorerIcon from '../assets/icons/explorer.svg';
import edgeIcon from '../assets/icons/edge.svg';
import settingsIcon from '../assets/icons/settings.svg';

const shortcuts = [
  { id: 'explorer', label: 'File Explorer', icon: explorerIcon },
  { id: 'edge', label: 'Microsoft Edge', icon: edgeIcon },
  { id: 'settings', label: 'Settings', icon: settingsIcon },
];

// PUBLIC_INTERFACE
export default function Desktop() {
  /** Desktop renders icons (shortcuts) and handles double-click open. */
  const { openWindow, focusWindow } = useUIStore();

  const onOpen = (id) => {
    openWindow(id);
    focusWindow(id);
  };

  return (
    <div className="desktop" role="application" aria-label="Windows Desktop">
      {shortcuts.map(s => (
        <Shortcut key={s.id} icon={s.icon} label={s.label} onOpen={() => onOpen(s.id)} />
      ))}
    </div>
  );
}
