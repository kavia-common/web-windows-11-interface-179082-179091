import React from 'react';

// PUBLIC_INTERFACE
export default function Shortcut({ icon, label, onOpen }) {
  /** Desktop shortcut with double-click to open. */
  const [clickedAt, setClickedAt] = React.useState(0);

  const onClick = () => {
    const now = Date.now();
    if (now - clickedAt < 300) {
      onOpen && onOpen();
    }
    setClickedAt(now);
  };

  return (
    <div className="shortcut" onClick={onClick} tabIndex={0} role="button" aria-label={label}>
      <img src={icon} alt="" />
      <div className="label">{label}</div>
    </div>
  );
}
