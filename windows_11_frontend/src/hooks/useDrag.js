import { useEffect } from 'react';
import { useUIStore } from '../state/useUIStore';

// PUBLIC_INTERFACE
export default function useDrag(ref, win) {
  /** Enables dragging a window by its titlebar. */
  const { moveWindow, focusWindow } = useUIStore();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startX = 0;
    let startY = 0;
    let origX = 0;
    let origY = 0;
    let dragging = false;

    const titlebar = el.querySelector('.titlebar');

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      if (!titlebar.contains(e.target)) return;
      dragging = true;
      focusWindow(win.id);
      startX = e.clientX;
      startY = e.clientY;
      origX = win.position.x;
      origY = win.position.y;
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    const onMouseMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      let nx = origX + dx;
      let ny = origY + dy;
      const maxX = window.innerWidth - 100;
      const maxY = window.innerHeight - 100;
      nx = Math.min(Math.max(- (win.size.width - 80), nx), maxX);
      ny = Math.min(Math.max(0, ny), maxY);
      moveWindow(win.id, nx, ny);
    };

    const onMouseUp = () => {
      dragging = false;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    el.addEventListener('mousedown', onMouseDown);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
    };
  }, [ref, win, moveWindow, focusWindow]);
}
