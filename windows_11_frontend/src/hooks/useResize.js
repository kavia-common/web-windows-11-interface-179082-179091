import { useEffect } from 'react';
import { useUIStore } from '../state/useUIStore';

const MIN_W = 360;
const MIN_H = 240;

// PUBLIC_INTERFACE
export default function useResize(ref, win) {
  /** Enables resizable edges/corners on a window via elements with data-dir. */
  const { resizeWindow, moveWindow, focusWindow } = useUIStore();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startX = 0;
    let startY = 0;
    let orig = { x: 0, y: 0, w: 0, h: 0 };
    let dir = null;
    let resizing = false;

    const onDown = (e) => {
      const handle = e.target.closest('.resize-handle');
      if (!handle) return;
      e.preventDefault();
      dir = handle.getAttribute('data-dir');
      if (!dir) return;
      resizing = true;
      focusWindow(win.id);
      startX = e.clientX;
      startY = e.clientY;
      orig = { x: win.position.x, y: win.position.y, w: win.size.width, h: win.size.height };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    };

    const onMove = (e) => {
      if (!resizing) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      let x = orig.x;
      let y = orig.y;
      let w = orig.w;
      let h = orig.h;

      if (dir.includes('e')) w = Math.max(MIN_W, orig.w + dx);
      if (dir.includes('s')) h = Math.max(MIN_H, orig.h + dy);
      if (dir.includes('w')) {
        const newW = Math.max(MIN_W, orig.w - dx);
        x = orig.x + (orig.w - newW);
        w = newW;
      }
      if (dir.includes('n')) {
        const newH = Math.max(MIN_H, orig.h - dy);
        y = orig.y + (orig.h - newH);
        h = newH;
      }

      // Constrain to viewport
      const maxW = window.innerWidth - x - 24;
      const maxH = window.innerHeight - y - 72;
      w = Math.min(w, maxW);
      h = Math.min(h, maxH);

      moveWindow(win.id, x, y);
      resizeWindow(win.id, w, h);
    };

    const onUp = () => {
      resizing = false;
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };

    el.addEventListener('mousedown', onDown);
    return () => {
      el.removeEventListener('mousedown', onDown);
    };
  }, [ref, win, resizeWindow, moveWindow, focusWindow]);
}
