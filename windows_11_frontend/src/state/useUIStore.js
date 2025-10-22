import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { applyThemeToDocument } from '../theme';
import explorerIcon from '../assets/icons/explorer.svg';
import edgeIcon from '../assets/icons/edge.svg';
import settingsIcon from '../assets/icons/settings.svg';

// Types
const initialWindows = {
  explorer: {
    id: 'explorer',
    title: 'File Explorer',
    icon: explorerIcon,
    open: false,
    minimized: false,
    zIndex: 1,
    position: { x: 80, y: 80 },
    size: { width: 640, height: 420 },
  },
  edge: {
    id: 'edge',
    title: 'Microsoft Edge',
    icon: edgeIcon,
    open: false,
    minimized: false,
    zIndex: 1,
    position: { x: 120, y: 120 },
    size: { width: 720, height: 480 },
  },
  settings: {
    id: 'settings',
    title: 'Settings',
    icon: settingsIcon,
    open: false,
    minimized: false,
    zIndex: 1,
    position: { x: 160, y: 140 },
    size: { width: 560, height: 420 },
  },
};

const initialState = {
  theme: 'light',
  startOpen: false,
  quickSettingsOpen: false,
  showNotifications: false,
  showSettings: false,
  searchOpen: false,
  windows: initialWindows,
  zCounter: 10,
  focusedId: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_START':
      return { ...state, startOpen: !state.startOpen, searchOpen: false, quickSettingsOpen: false };
    case 'OPEN_SEARCH':
      return { ...state, searchOpen: true, startOpen: false };
    case 'CLOSE_SEARCH':
      return { ...state, searchOpen: false };
    case 'TOGGLE_QS':
      return { ...state, quickSettingsOpen: !state.quickSettingsOpen, showNotifications: false };
    case 'TOGGLE_NOTIFICATIONS':
      return { ...state, showNotifications: !state.showNotifications, quickSettingsOpen: false };
    case 'TOGGLE_SETTINGS_MODAL':
      return { ...state, showSettings: !state.showSettings };
    case 'SET_THEME':
      applyThemeToDocument(action.value);
      return { ...state, theme: action.value };
    case 'OPEN_WINDOW': {
      const id = action.id;
      const z = state.zCounter + 1;
      const win = state.windows[id];
      if (!win) return state;
      return {
        ...state,
        windows: {
          ...state.windows,
          [id]: { ...win, open: true, minimized: false, zIndex: z },
        },
        zCounter: z,
        focusedId: id,
      };
    }
    case 'FOCUS_WINDOW': {
      const id = action.id;
      const win = state.windows[id];
      if (!win) return state;
      const z = state.zCounter + 1;
      return {
        ...state,
        windows: { ...state.windows, [id]: { ...win, zIndex: z, minimized: false } },
        zCounter: z,
        focusedId: id,
      };
    }
    case 'MINIMIZE_WINDOW': {
      const id = action.id;
      const win = state.windows[id];
      if (!win) return state;
      return {
        ...state,
        windows: { ...state.windows, [id]: { ...win, minimized: true } },
        focusedId: state.focusedId === id ? null : state.focusedId,
      };
    }
    case 'CLOSE_WINDOW': {
      const id = action.id;
      const win = state.windows[id];
      if (!win) return state;
      return {
        ...state,
        windows: { ...state.windows, [id]: { ...win, open: false, minimized: false } },
        focusedId: state.focusedId === id ? null : state.focusedId,
      };
    }
    case 'MOVE_WINDOW': {
      const { id, x, y } = action;
      const win = state.windows[id];
      if (!win) return state;
      return { ...state, windows: { ...state.windows, [id]: { ...win, position: { x, y } } } };
    }
    case 'RESIZE_WINDOW': {
      const { id, width, height } = action;
      const win = state.windows[id];
      if (!win) return state;
      return { ...state, windows: { ...state.windows, [id]: { ...win, size: { width, height } } } };
    }
    default:
      return state;
  }
}

const UIStoreContext = createContext(null);

// PUBLIC_INTERFACE
export function UIStoreProvider({ children }) {
  /** Context provider for UI state of the Windows 11 clone. */
  const [state, dispatch] = useReducer(reducer, initialState);
  const api = useMemo(() => {
    return {
      state,
      toggleStart: () => dispatch({ type: 'TOGGLE_START' }),
      openSearch: () => dispatch({ type: 'OPEN_SEARCH' }),
      closeSearch: () => dispatch({ type: 'CLOSE_SEARCH' }),
      toggleQuickSettings: () => dispatch({ type: 'TOGGLE_QS' }),
      toggleNotifications: () => dispatch({ type: 'TOGGLE_NOTIFICATIONS' }),
      toggleSettingsModal: () => dispatch({ type: 'TOGGLE_SETTINGS_MODAL' }),
      setTheme: (value) => dispatch({ type: 'SET_THEME', value }),
      openWindow: (id) => dispatch({ type: 'OPEN_WINDOW', id }),
      focusWindow: (id) => dispatch({ type: 'FOCUS_WINDOW', id }),
      minimizeWindow: (id) => dispatch({ type: 'MINIMIZE_WINDOW', id }),
      closeWindow: (id) => dispatch({ type: 'CLOSE_WINDOW', id }),
      moveWindow: (id, x, y) => dispatch({ type: 'MOVE_WINDOW', id, x, y }),
      resizeWindow: (id, width, height) => dispatch({ type: 'RESIZE_WINDOW', id, width, height }),
    };
  }, [state]);
  return <UIStoreContext.Provider value={api}>{children}</UIStoreContext.Provider>;
}

// PUBLIC_INTERFACE
export function useUIStore() {
  /** Hook to access global UI store. */
  const ctx = useContext(UIStoreContext);
  if (!ctx) throw new Error('useUIStore must be used within UIStoreProvider');
  return ctx;
}
