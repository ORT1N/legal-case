'use client';

import {useLocale} from '../locale';
import {sitePath} from '../../lib/site-path';

const copy = {
  kk: {
    back: 'Басты бетке',
    title: 'Әкімшілік панель',
    description: 'Қауіпсіз LEGAL ADMIN панелі бөлек бетте ашылады. Кіру үшін расталған аккаунт және аутентификатор қолданбасы қажет.',
    open: 'LEGAL ADMIN жүйесіне кіру',
    note: 'Қол жеткізу және әр модульдің рұқсаты серверде тексеріледі.',
  },
  ru: {
    back: 'На главную',
    title: 'Административная панель',
    description: 'Защищённая панель LEGAL ADMIN открывается отдельно. Для входа нужны подтверждённый аккаунт и приложение-аутентификатор.',
    open: 'Войти в LEGAL ADMIN',
    note: 'Доступ и права каждого модуля проверяются сервером.',
  },
  en: {
    back: 'Home',
    title: 'Admin panel',
    description: 'The protected LEGAL ADMIN panel opens separately. A confirmed account and an authenticator app are required to sign in.',
    open: 'Open LEGAL ADMIN',
    note: 'Access and each module permission are checked by the server.',
  },
} as const;

export default function AdminEntryPage() {
  const locale = useLocale();
  const t = copy[locale];
  return <main className="account-page">
    <a href={sitePath('/')}>{t.back}</a>
    <section className="account-card">
      <h1>{t.title}</h1>
      <p>{t.description}</p>
      <a className="button primary" href={sitePath('/legacy/admin.html')}>{t.open}</a>
      <p role="note">{t.note}</p>
    </section>
  </main>;
}
