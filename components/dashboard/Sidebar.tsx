'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo, Icon } from './primitives';

const navItems = [
  { href: "/routes",     label: "Routes",            badge: "8",  badgeRed: false, icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" },
  { href: "/deliveries", label: "Deliveries",        badge: "3",  badgeRed: true,  icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { href: "/drivers",    label: "Drivers",           badge: null, badgeRed: false, icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm11 4l-2-2m0 0l-2-2m2 2l2-2m-2 2l-2 2" },
  { href: "#",           label: "Optimization",      badge: null, badgeRed: false, icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { href: "#",           label: "Collection Points", badge: null, badgeRed: false, icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '#') return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <div className={`sb-overlay ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "sb-open" : "sb-closed"}`}>
        <div className="sb-logo"><Logo /></div>
        <div className="sb-section">Last Mile Delivery</div>
        {navItems.map(it => (
          <Link
            key={it.href + it.label}
            href={it.href}
            className={`nav-item ${isActive(it.href) ? "active" : ""}`}
            onClick={onClose}
          >
            <div className="nav-left"><Icon d={it.icon} size={15} />{it.label}</div>
            {it.badge && <span className={`nav-badge ${it.badgeRed ? "red" : ""}`}>{it.badge}</span>}
          </Link>
        ))}
        <div className="sb-foot">
          <div className="nav-item"><div className="nav-left"><Icon d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" size={15} />Support</div></div>
          <div className="nav-item"><div className="nav-left"><Icon d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" size={15} />Settings</div></div>
          <div className="user-row">
            <div className="u-avatar">RN</div>
            <div style={{ flex: 1, minWidth: 0 }}><div className="u-name">Raphael Ngongo</div><div className="u-email">olivia@untitledui.com</div></div>
            <Icon d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" size={13} />
          </div>
        </div>
      </aside>
    </>
  );
}
