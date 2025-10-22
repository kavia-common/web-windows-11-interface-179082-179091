import React, { useRef } from 'react';
import { useUIStore } from '../state/useUIStore';
import useDrag from '../hooks/useDrag';
import useResize from '../hooks/useResize';

// PUBLIC_INTERFACE
export default function Window({ win }) {
  /** Window with draggable titlebar and resizable edges/corners. */
  const { focusWindow, minimizeWindow, closeWindow } = useUIStore();
  const ref = useRef(null);

  useDrag(ref, win);
  useResize(ref, win);

  const style = {
    left: win.position.x,
    top: win.position.y,
    width: win.size.width,
    height: win.size.height,
    zIndex: win.zIndex,
  };

  const onFocus = () => focusWindow(win.id);

  return (
    <div
      ref={ref}
      className={'window' + (/* Focus check happens on store consumer */ '' ) + (win.id ? (win.id === win.focusedId ? ' focused' : '') : '')}
      style={style}
      onMouseDown={onFocus}
      role="dialog"
      aria-label={win.title}
    >
      <div className="titlebar" onMouseDown={onFocus}>
        <img src={win.icon} alt="" className="icon-16" />
        <div className="title">{win.title}</div>
        <div className="win-controls">
          <button className="win-btn" onClick={() => minimizeWindow(win.id)} title="Minimize" aria-label="Minimize">➖</button>
          <button className="win-btn" onClick={onFocus} title="Maximize (not implemented)" aria-label="Maximize">🗖</button>
          <button className="win-btn close" onClick={() => closeWindow(win.id)} title="Close" aria-label="Close">✖</button>
        </div>
      </div>
      <div className="window-body">
        {win.id === 'explorer' && <ExplorerContent />}
        {win.id === 'edge' && <EdgeContent />}
        {win.id === 'settings' && <SettingsContent />}
      </div>

      {/* Resize handles */}
      <div className="resize-handle n" data-dir="n" />
      <div className="resize-handle s" data-dir="s" />
      <div className="resize-handle e" data-dir="e" />
      <div className="resize-handle w" data-dir="w" />
      <div className="resize-handle ne" data-dir="ne" />
      <div className="resize-handle nw" data-dir="nw" />
      <div className="resize-handle se" data-dir="se" />
      <div className="resize-handle sw" data-dir="sw" />
    </div>
  );
}

function ExplorerContent() {
  return (
    <div className="col">
      <div className="row" style={{ gap: 6 }}>
        <button className="btn">New</button>
        <button className="btn" style={{ background: 'var(--accent)' }}>Upload</button>
      </div>
      <div style={{ border: 'var(--border)', borderRadius: 10, padding: 12 }}>
        <strong>Quick access</strong>
        <ul>
          <li>Desktop</li>
          <li>Documents</li>
          <li>Downloads</li>
          <li>Pictures</li>
        </ul>
      </div>
    </div>
  );
}
function EdgeContent() {
  return (
    <div className="col">
      <div className="row" style={{ gap: 8 }}>
        <input placeholder="Search or enter address" style={{ flex: 1, padding: 8, borderRadius: 8, border: 'var(--border)', background: 'transparent', color: 'var(--text)' }} />
        <button className="btn">Go</button>
      </div>
      <div style={{ marginTop: 8, color: 'var(--muted)' }}>
        This is a placeholder browser window. For demo only.
      </div>
    </div>
  );
}
function SettingsContent() {
  return (
    <div className="col">
      <div style={{ padding: 8, borderRadius: 10, border: 'var(--border)' }}>
        <strong>Personalization</strong>
        <p>Open Quick Settings from the tray to toggle theme.</p>
      </div>
    </div>
  );
}
