import React from 'react';
import { useUIStore } from '../state/useUIStore';
import Window from './Window';

// PUBLIC_INTERFACE
export default function WindowManager() {
  /** Renders all open windows with proper z-index ordering. */
  const { state } = useUIStore();
  const windows = Object.values(state.windows)
    .filter(w => w.open && !w.minimized)
    .sort((a, b) => a.zIndex - b.zIndex);

  return (
    <>
      {windows.map(w => (
        <Window key={w.id} win={w} />
      ))}
    </>
  );
}
