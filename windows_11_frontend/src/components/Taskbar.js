import React from 'react';
import { useUIStore } from '../state/useUIStore';
import startIcon from '../assets/icons/start.svg';

// PUBLIC_INTERFACE
export default function Taskbar() {
  /** Taskbar with Start button, running tasks, and tray placeholder. */
  const { state, toggleStart, openWindow, focusWindow, minimizeWindow } = useUIStore();

  const tasks = Object.values(state.windows).filter(w => w.open);

  const onTaskClick = (id) => {
    const win = state.windows[id];
    if (!win.open) {
      openWindow(id);
    } else if (state.focusedId === id && !win.minimized) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  return (
    <div className="taskbar" role="toolbar" aria-label="Taskbar">
      <button className="start" aria-label="Start" onClick={toggleStart}>
        <img className="icon-20" src={startIcon} alt="Start" />
      </button>
      <div className="task-items" aria-label="Taskbar apps">
        {tasks.map(t => (
          <button
            key={t.id}
            className={'task-btn' + (state.focusedId === t.id && !t.minimized ? ' active' : '')}
            onClick={() => onTaskClick(t.id)}
            title={t.title}
          >
            <img src={t.icon} alt="" className="icon-20" />
            <span style={{ whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{t.title}</span>
          </button>
        ))}
      </div>
      <div className="tray">
        <Clock />
      </div>
    </div>
  );
}

function Clock() {
  const { toggleQuickSettings, toggleNotifications } = useUIStore();
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString();
  return (
    <>
      <button className="task-btn" onClick={toggleQuickSettings} aria-label="Quick Settings">⚙️</button>
      <button className="task-btn" onClick={toggleNotifications} aria-label="Notifications">
        <div className="col" style={{ alignItems: 'flex-end' }}>
          <span>{time}</span>
          <small style={{ color: 'var(--muted)' }}>{date}</small>
        </div>
      </button>
    </>
  );
}
