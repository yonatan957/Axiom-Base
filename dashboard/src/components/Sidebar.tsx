'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  agentCount: number;
  skillCount: number;
  projectCount: number;
}

const NAV_ITEMS = [
  { href: '/',         icon: '⬡',  label: 'Command Center' },
  { href: '/agents',   icon: '👥', label: 'Agents',   badge: 'agentCount' },
  { href: '/skills',   icon: '📚', label: 'Skills',   badge: 'skillCount' },
  { href: '/graph',    icon: '🕸️', label: 'Graph'    },
  { href: '/projects', icon: '📁', label: 'Projects', badge: 'projectCount' },
  { href: '/mission',  icon: '🎯', label: 'Mission'  },
];

export function Sidebar({ agentCount, skillCount, projectCount }: SidebarProps) {
  const pathname = usePathname();

  const badges: Record<string, number> = {
    agentCount,
    skillCount,
    projectCount,
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-text">
          <span>⬡</span>
          <span>DevSwarm HQ</span>
        </div>
        <div className="sidebar-logo-sub">Autonomous Agency</div>
        <div className="sidebar-status">
          <span className="sidebar-status-dot" />
          <span>All Systems Online</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-label">Navigation</div>
        {NAV_ITEMS.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
          >
            <span className="nav-link-icon">{item.icon}</span>
            <span>{item.label}</span>
            {item.badge && badges[item.badge] > 0 && (
              <span className="nav-link-badge">{badges[item.badge]}</span>
            )}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div>v1.0.0 · Antigravity CLI</div>
        <div style={{ marginTop: '4px', color: 'var(--text-muted)', opacity: 0.6 }}>
          © DevSwarm 2025
        </div>
      </div>
    </aside>
  );
}
