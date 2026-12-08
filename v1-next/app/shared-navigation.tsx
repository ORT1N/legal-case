'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect} from 'react';
import {useLocale} from './locale';
import type {Locale} from './messages';

const copy = {
  kk: {home: 'Басты бет', cases: 'Кейстер', academy: 'Академия', study: 'Оқу құралдары', legal: 'Құқық', profile: 'Профиль', nav: 'Негізгі навигация', brand: 'LEGAL CASE басты беті', skip: 'Мазмұнға өту'},
  ru: {home: 'Главная', cases: 'Кейсы', academy: 'Академия', study: 'Учебные инструменты', legal: 'Право', profile: 'Профиль', nav: 'Основная навигация', brand: 'Главная LEGAL CASE', skip: 'К содержанию'},
  en: {home: 'Home', cases: 'Cases', academy: 'Academy', study: 'Study tools', legal: 'Law', profile: 'Profile', nav: 'Main navigation', brand: 'LEGAL CASE home', skip: 'Skip to content'},
} satisfies Record<Locale, Record<string, string>>;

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

  const items = [
    {href: '/', label: t.home},
    {href: '/cases', label: t.cases},
    {href: '/academy', label: t.academy},
    {href: '/study', label: t.study},
    {href: '/legal', label: t.legal},
    {href: '/profile', label: t.profile},
  ];

  return <header className="shared-nav-header">
    <a className="shared-nav-skip" href="#main-content">{t.skip}</a>
    <Link className="brand shared-nav-brand" href="/" aria-label={t.brand}>LEGAL CASE</Link>
    <nav className="shared-nav-links" aria-label={t.nav}>
      {items.map(item => {
        const current = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
        return <Link key={item.href} href={item.href} aria-current={current ? 'page' : undefined}>{item.label}</Link>;
      })}
    </nav>
  </header>;
}
