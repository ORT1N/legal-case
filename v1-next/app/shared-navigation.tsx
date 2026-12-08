'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, type ReactNode} from 'react';
import {useLocale} from './locale';
import type {Locale} from './messages';

const copy = {
  kk: {home: 'Басты бет', cases: 'Кейстер', academy: 'Академия', study: 'Оқу құралдары', legal: 'Құқық', profile: 'Профиль', nav: 'Негізгі навигация', brand: 'LEGAL CASE басты беті', skip: 'Мазмұнға өту'},
  ru: {home: 'Главная', cases: 'Кейсы', academy: 'Академия', study: 'Учебные инструменты', legal: 'Право', profile: 'Профиль', nav: 'Основная навигация', brand: 'Главная LEGAL CASE', skip: 'К содержанию'},
  en: {home: 'Home', cases: 'Cases', academy: 'Academy', study: 'Study tools', legal: 'Law', profile: 'Profile', nav: 'Main navigation', brand: 'LEGAL CASE home', skip: 'Skip to content'},
} satisfies Record<Locale, Record<string, string>>;

type NavigationIconName = 'home' | 'cases' | 'academy' | 'study' | 'legal' | 'profile';

const iconPaths: Record<NavigationIconName, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,
  cases: <><path d="M3 7h7l2 2h9v11H3z"/><path d="M3 11h18"/></>,
  academy: <><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/></>,
  study: <><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v17H5.5A2.5 2.5 0 0 0 3 22z"/><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v17h6.5A2.5 2.5 0 0 1 21 22z"/></>,
  legal: <><path d="M12 3v18M5 7h14M8 7l-4 8h8zM16 7l-4 8h8zM8 21h8"/></>,
  profile: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
};

function NavigationIcon({name}: {name: NavigationIconName}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name]}</svg>;
}

export default function SharedNavigation() {
  const pathname = usePathname() || '/';
  const locale = useLocale();
  const t = copy[locale];

  useEffect(() => {
    const main = document.querySelector('main');
    if (main && !main.id) main.id = 'main-content';
    if (main && !main.hasAttribute('tabindex')) main.tabIndex = -1;
  }, [pathname]);

  if (pathname === '/' || pathname === '/admin') return null;

  const items: Array<{href: string; label: string; icon: NavigationIconName}> = [
    {href: '/', label: t.home, icon: 'home'},
    {href: '/cases', label: t.cases, icon: 'cases'},
    {href: '/academy', label: t.academy, icon: 'academy'},
    {href: '/study', label: t.study, icon: 'study'},
    {href: '/legal', label: t.legal, icon: 'legal'},
    {href: '/profile', label: t.profile, icon: 'profile'},
  ];

  return <header className="shared-nav-header">
    <a className="shared-nav-skip" href="#main-content">{t.skip}</a>
    <Link className="brand shared-nav-brand" href="/" aria-label={t.brand}>LEGAL CASE</Link>
    <nav className="shared-nav-links" aria-label={t.nav}>
      {items.map(item => {
        const current = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
        return <Link key={item.href} href={item.href} aria-current={current ? 'page' : undefined}><NavigationIcon name={item.icon}/><span>{item.label}</span></Link>;
      })}
    </nav>
  </header>;
}
