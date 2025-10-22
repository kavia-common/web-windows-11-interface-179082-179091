import React from 'react';
import './index.css';
import './App.css';
import { UIStoreProvider, useUIStore } from './state/useUIStore';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import StartMenu from './components/StartMenu';
import SystemTray from './components/SystemTray';
import WindowManager from './components/WindowManager';
import Notifications from './components/Notifications';
import SettingsModal from './components/SettingsModal';
import SearchBox from './components/SearchBox';

// PUBLIC_INTERFACE
function AppShell() {
  /** The AppShell composes all major UI pieces of the Windows 11 clone. */
  const { state } = useUIStore();
  return (
    <div className="os-root" data-theme={state.theme}>
      <Desktop />
      <WindowManager />
      <Taskbar />
      {state.startOpen && <StartMenu />}
      <SystemTray />
      {state.showNotifications && <Notifications />}
      {state.showSettings && <SettingsModal />}
      <SearchBox />
    </div>
  );
}

// PUBLIC_INTERFACE
export default function App() {
  /** App wraps AppShell with the UIStoreProvider */
  return (
    <UIStoreProvider>
      <AppShell />
    </UIStoreProvider>
  );
}
