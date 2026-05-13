import { NavLink } from 'react-router-dom';
import type { PropsWithChildren } from 'react';
import type { NavItem } from '../../types/showcase';

const navItems: NavItem[] = [
  {
    label: '用户列表',
    to: '/',
    description: '搜索、分页与详情弹窗',
  },
  {
    label: 'Components',
    to: '/components',
    description: '组件分类与使用说明',
  },
  {
    label: 'Data Playground',
    to: '/data-playground',
    description: 'Mock 数据与状态演示',
  },
];

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">React + Vite + TypeScript</p>
          <h1 className="brand-title">用户搜索列表案例</h1>
        </div>
        <nav className="topnav" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive ? 'topnav-link topnav-link-active' : 'topnav-link'
              }
            >
              <span>{item.label}</span>
              <small>{item.description}</small>
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="page-frame">{children}</main>
    </div>
  );
}
