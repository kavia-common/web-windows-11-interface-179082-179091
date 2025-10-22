import React from 'react';
import { useUIStore } from '../state/useUIStore';

// PUBLIC_INTERFACE
export default function SearchBox() {
  /** Minimal search UI placeholder, hidden unless state.searchOpen is true. */
  const { state, closeSearch } = useUIStore();

  if (!state.searchOpen) return null;

  return (
    <div className="search-box" role="dialog" aria-label="Search">
      <input className="search-input" placeholder="Search apps, settings, files" autoFocus />
      <div style={{ padding: 12, color: 'var(--muted)' }}>
        Type to search...
        <div style={{ marginTop: 8 }}>
          <button className="btn" onClick={closeSearch}>Close</button>
        </div>
      </div>
    </div>
  );
}
