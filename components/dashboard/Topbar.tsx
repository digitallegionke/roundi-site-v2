'use client';

import { Logo, Icon } from './primitives';

interface TopbarProps {
  onMenu: () => void;
}

export function Topbar({ onMenu }: TopbarProps) {
  return (
    <div className="topbar">
      <button className="burger" onClick={onMenu}><Icon d="M4 6h16M4 12h16M4 18h16" size={18} /></button>
      <Logo />
      <div style={{ width: 36 }} />
    </div>
  );
}
