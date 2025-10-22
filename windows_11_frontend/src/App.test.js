import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

function getByLabel(name) {
  return screen.getByLabelText(name);
}

test('Taskbar renders with a Start button', () => {
  render(<App />);
  expect(getByLabel(/Start/i)).toBeInTheDocument();
});

test('Clicking Start toggles the Start menu', () => {
  render(<App />);
  const startBtn = getByLabel(/Start/i);
  fireEvent.click(startBtn);
  expect(screen.getByRole('dialog', { name: /start menu/i })).toBeInTheDocument();
});

test('Double-clicking a Desktop shortcut opens a Window', () => {
  render(<App />);
  const explorerShortcut = screen.getByRole('button', { name: /file explorer/i });
  fireEvent.click(explorerShortcut);
  fireEvent.click(explorerShortcut);
  expect(screen.getByRole('dialog', { name: /file explorer/i })).toBeInTheDocument();
});

test('System tray quick settings opens', () => {
  render(<App />);
  const qsBtn = getByLabel(/Quick Settings/i);
  fireEvent.click(qsBtn);
  expect(screen.getByRole('dialog', { name: /quick settings/i })).toBeInTheDocument();
});

test('Notifications center opens from clock', () => {
  render(<App />);
  const notifBtn = getByLabel(/Notifications/i);
  fireEvent.click(notifBtn);
  expect(screen.getByRole('dialog', { name: /notification center/i })).toBeInTheDocument();
});
