'use client';

import {useRef, useState} from 'react';
import {
  buildLocalLearningExport, clearLocalLearningData, mergeLegacyLearningExport, migrateLegacyGuestData,
  parseLegacyLearningExport, type LocalLearningData,
} from '../../lib/local-learning-data.mjs';
import {useLocale} from '../locale';
import type {Locale} from '../messages';

const copy = {
  kk: {
    title: 'Жергілікті оқу деректері',
    intro: 'Жауаптар, таңдаулылар мен жазбалар осы браузерде сақталады. ИИН, аккаунт деректері мен құпиясөздер экспортқа кірмейді және импорт кезінде серверге жіберілмейді. Жазбалар жеке мәлімет қамтуы мүмкін.',
    export: 'Осы құрылғының деректерін жүктеу', importTitle: 'LEGAL CASE экспортын біріктіру',
    file: 'JSON файлы', merge: 'Деректерді біріктіру', confirm: 'Файлдағы оқу деректерін осы құрылғыдағы профильге біріктіру керек пе? Бар деректер сақталады. Ештеңе серверге жіберілмейді.',
    loaded: 'Файл тексерілді. Енді біріктіруді растаңыз.', invalid: 'Файл жарамсыз немесе 5 МБ-тан үлкен.',
    success: 'Оқу деректері біріктірілді.', failed: 'Сақтау мүмкін болмады. Қойманы тексеріңіз.',
    clear: 'Осы құрылғыдағы оқу деректерін жою', clearConfirm: 'Белсенді жергілікті профильдің осы браузердегі оқу деректерін жою керек пе? Қонақ профилі үшін ескі қонақ деректері де жойылады. Аккаунт пен сервердегі деректер өзгермейді.', cleared: 'Осы құрылғыдағы жергілікті оқу деректері жойылды.',
    legacy: 'Осы браузердегі ескі қонақ деректерін көшіру', legacyConfirm: 'Ескі сайттың тек қонақ профиліндегі жауаптар, таңдаулылар, жазбалар мен Академия прогресі көшіріледі. Ескі деректер өшірілмейді. Жалғастыру керек пе?',
    legacySuccess: 'Ескі қонақ деректері көшірілді. Ескі жазбалар сақталды.', legacyEmpty: 'Көшірілетін ескі қонақ деректері табылмады.',
    summary: 'Табылды: {answers} жауап, {bookmarks} таңдаулы, {notes} жазба, {courses} Академия бағыты.',
  },
  ru: {
    title: 'Локальные учебные данные',
    intro: 'Ответы, избранное и заметки хранятся в этом браузере. ИИН, данные аккаунта и пароли не включаются в экспорт и не отправляются на сервер при импорте. Заметки могут содержать личные сведения.',
    export: 'Скачать данные этого устройства', importTitle: 'Объединить экспорт LEGAL CASE',
    file: 'JSON-файл', merge: 'Объединить данные', confirm: 'Объединить учебные данные из файла с локальным профилем этого устройства? Существующие данные сохранятся. Ничего не отправляется на сервер.',
    loaded: 'Файл проверен. Теперь подтвердите объединение.', invalid: 'Файл не распознан или превышает 5 МБ.',
    success: 'Учебные данные объединены.', failed: 'Не удалось сохранить данные. Проверьте хранилище браузера.',
    clear: 'Удалить учебные данные с этого устройства', clearConfirm: 'Удалить учебные данные активного локального профиля из этого браузера? Для гостевого профиля также удалятся старые гостевые учебные данные. Аккаунт и данные на сервере не изменяются.', cleared: 'Локальные учебные данные удалены с этого устройства.',
    legacy: 'Перенести старые гостевые данные из этого браузера', legacyConfirm: 'Будут скопированы только ответы, избранное, заметки и прогресс Академии старого гостевого профиля. Исходные данные останутся на месте. Продолжить?',
    legacySuccess: 'Старые гостевые данные скопированы. Исходные записи сохранены.', legacyEmpty: 'Старых гостевых данных для переноса не найдено.',
    summary: 'Найдено: {answers} ответов, {bookmarks} избранных, {notes} заметок, {courses} курсов Академии.',
  },
  en: {
    title: 'Local learning data',
    intro: 'Answers, bookmarks, and notes stay in this browser. IIN, account data, and passwords are excluded from exports and are not sent to a server during import. Notes may contain personal information.',
    export: 'Download this device’s data', importTitle: 'Merge a LEGAL CASE export',
    file: 'JSON file', merge: 'Merge data', confirm: 'Merge learning data from this file into this device’s local profile? Existing data will be kept. Nothing is uploaded.',
    loaded: 'File validated. Confirm the merge to continue.', invalid: 'The file is invalid or larger than 5 MB.',
    success: 'Learning data was merged.', failed: 'Could not save the data. Check browser storage.',
    clear: 'Delete learning data from this device', clearConfirm: 'Delete learning data for the active local profile from this browser? For a guest profile, older guest learning data will also be removed. Your account and server data will not change.', cleared: 'Local learning data was deleted from this device.',
    legacy: 'Migrate old guest data from this browser', legacyConfirm: 'This copies only answers, bookmarks, notes, and Academy progress from the old site’s guest profile. The source data stays unchanged. Continue?',
    legacySuccess: 'Old guest data was copied. The original records remain unchanged.', legacyEmpty: 'No old guest data was found to migrate.',
    summary: 'Found: {answers} answers, {bookmarks} bookmarks, {notes} notes, {courses} Academy courses.',
  },
} satisfies Record<Locale, Record<string, string>>;

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function LocalDataTransfer({scope}: {scope: string}) {
  const locale = useLocale();
  const t = copy[locale];
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<LocalLearningData | null>(null);
  const [status, setStatus] = useState('');

  function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    setPending(null);
    setStatus('');
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE || !/\.json$/i.test(file.name)) {
      setStatus(t.invalid);
      return;
    }
    void file.text().then(text => {
      const parsed = parseLegacyLearningExport(text);
      setPending(parsed);
      const nextCounts = {
        answers: Object.keys(parsed.caseProgress).length,
        bookmarks: parsed.bookmarks.length,
        notes: Object.keys(parsed.caseDrafts).length,
        courses: Object.keys(parsed.academy.courses).length,
      };
      setStatus(t.loaded + ' ' + t.summary.replace('{answers}', String(nextCounts.answers))
        .replace('{bookmarks}', String(nextCounts.bookmarks)).replace('{notes}', String(nextCounts.notes))
        .replace('{courses}', String(nextCounts.courses)));
    }).catch(() => setStatus(t.invalid));
  }

  function mergeFile() {
    if (!pending) return;
    if (!window.confirm(t.confirm)) return;
    try {
      mergeLegacyLearningExport(window.localStorage, pending, undefined, scope);
      setPending(null);
      if (fileRef.current) fileRef.current.value = '';
      setStatus(t.success);
    } catch {
      setStatus(t.failed);
    }
  }

  function exportFile() {
    try {
      const payload = buildLocalLearningExport(window.localStorage, undefined, new Date().toISOString(), scope);
      const blob = new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `legal-case-learning-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setStatus(t.failed);
    }
  }

  function migrateGuest() {
    if (!window.confirm(t.legacyConfirm)) return;
    try {
      const result = migrateLegacyGuestData(window.localStorage);
      setStatus(result.answers + result.bookmarks + result.notes + result.academyCourses > 0 ? t.legacySuccess : t.legacyEmpty);
    } catch {
      setStatus(t.failed);
    }
  }

  function clearLocalData() {
    if (!window.confirm(t.clearConfirm)) return;
    try {
      clearLocalLearningData(window.localStorage, scope);
      setPending(null);
      if (fileRef.current) fileRef.current.value = '';
      setStatus(t.cleared);
    } catch {
      setStatus(t.failed);
    }
  }

  return <section className="local-data-transfer" aria-labelledby="local-data-title">
    <h2 id="local-data-title">{t.title}</h2>
    <p>{t.intro}</p>
    <div className="local-data-actions">
      <button type="button" onClick={exportFile}>{t.export}</button>
      {scope === 'guest' && <button type="button" onClick={migrateGuest}>{t.legacy}</button>}
      <button className="danger" type="button" onClick={clearLocalData}>{t.clear}</button>
    </div>
    <fieldset>
      <legend>{t.importTitle}</legend>
      <label>{t.file}<input ref={fileRef} type="file" accept="application/json,.json" onChange={onFile}/></label>
      <button type="button" disabled={!pending} onClick={mergeFile}>{t.merge}</button>
    </fieldset>
    <p role="status" aria-live="polite">{status}</p>
  </section>;
}
