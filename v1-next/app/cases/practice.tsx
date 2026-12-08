'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {grade} from '../../lib/case-engine.mjs';
import {readLocalLearningData, recordLocalAnswerAttempt, toggleLocalBookmark, writeLocalCaseDraft} from '../../lib/local-learning-data.mjs';
import {LearningProgress} from '../learning-progress';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';
import {LanguageSelect, useLocale} from '../locale';
import type {PracticeCase} from './case-catalog';

const controls = {
  kk: {back: 'Құқықтық кейстер', check: 'Жауапты тексеру', right: 'Дұрыс.', wrong: 'Жауап қате.', law: 'Құқықтық негіз', source: 'Ресми дереккөзді ашу', bookmark: 'Таңдаулыға қосу', bookmarked: 'Таңдаулыдан алып тастау', note: 'Жеке оқу жазбасы', noteHelp: 'Жазба тек осы құрылғыда сақталады. ЖСН немесе құпия ақпаратты жазбаңыз.', noteSaved: 'Жазба осы құрылғыда сақталды.', noteCleared: 'Жазба осы құрылғыдан өшірілді.'},
  ru: {back: 'Юридические кейсы', check: 'Проверить ответ', right: 'Верно.', wrong: 'Ответ неверный.', law: 'Правовая основа', source: 'Открыть официальный источник', bookmark: 'В избранное', bookmarked: 'Убрать из избранного', note: 'Личная учебная заметка', noteHelp: 'Заметка хранится только на этом устройстве. Не указывайте ИИН или конфиденциальные сведения.', noteSaved: 'Заметка сохранена на этом устройстве.', noteCleared: 'Заметка удалена с этого устройства.'},
  en: {back: 'Legal cases', check: 'Check answer', right: 'Correct.', wrong: 'Incorrect.', law: 'Legal reference', source: 'Open official source', bookmark: 'Add bookmark', bookmarked: 'Remove bookmark', note: 'Personal study note', noteHelp: 'This note stays on this device. Do not enter IIN or confidential information.', noteSaved: 'Note saved on this device.', noteCleared: 'Note removed from this device.'},
};

function Exercise({exercise, position, onSelect, localScope}: {exercise: PracticeCase; position: number; onSelect: (position: number) => void; localScope: string | null}) {
  const locale = useLocale();
  const t = exercise.copy[locale];
  const [checked, setChecked] = useState<number | null>(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [note, setNote] = useState('');
  const [noteReady, setNoteReady] = useState(false);
  const [noteDirty, setNoteDirty] = useState(false);
  const [noteStatus, setNoteStatus] = useState<'saved' | 'cleared' | null>(null);
  const result = checked === position ? grade([exercise.correct], [exercise.answers[position - 1]]) : null;

  useEffect(() => {
    if (!localScope) return;
    const local = readLocalLearningData(window.localStorage, undefined, localScope);
    setBookmarked(local.bookmarks.includes(exercise.id));
    setNote(local.caseDrafts[exercise.id] ?? '');
    setNoteReady(true);
  }, [exercise.id, localScope]);

  useEffect(() => {
    if (!noteReady || !localScope || !noteDirty) return;
    setNoteStatus(null);
    const timer = window.setTimeout(() => {
      try {
        writeLocalCaseDraft(window.localStorage, exercise.id, note, undefined, localScope);
        setNoteStatus(note.trim() ? 'saved' : 'cleared');
        setNoteDirty(false);
      } catch { setNoteStatus(null); }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [exercise.id, note, noteReady, noteDirty, localScope]);

  return <article className="tile">
    <p>{t.scenario}</p>
    <fieldset className="case-answers">
      <legend>{t.question}</legend>
      {exercise.answers.map((answer, index) => (
        <label key={answer}>
          <input type="radio" name="answer" checked={position === index + 1} onChange={() => {
            setChecked(null);
            onSelect(index + 1);
          }}/>
          {t.choices[index]}
        </label>
      ))}
    </fieldset>
    <button type="button" disabled={position === 0} onClick={() => {
      setChecked(position);
      try { if (localScope) recordLocalAnswerAttempt(window.localStorage, 'cases', exercise.id, position - 1, exercise.answers[position - 1] === exercise.correct, Date.now(), undefined, localScope); } catch {}
    }}>{controls[locale].check}</button>
    <div role="status">{result !== null && <p><strong>{result === 100 ? controls[locale].right : controls[locale].wrong}</strong> {t.explanation}</p>}</div>
    <p><strong>{controls[locale].law}:</strong> {exercise.law[locale]}</p>
    {exercise.sourceUrl && <p><a href={exercise.sourceUrl} target="_blank" rel="noopener noreferrer">{controls[locale].source}</a></p>}
    <button type="button" disabled={!localScope} aria-pressed={bookmarked} onClick={() => {
      try { setBookmarked(toggleLocalBookmark(window.localStorage, exercise.id, undefined, localScope ?? undefined)); } catch {}
    }}>{bookmarked ? controls[locale].bookmarked : controls[locale].bookmark}</button>
    <label className="local-case-note">{controls[locale].note}
      <textarea maxLength={4000} disabled={!localScope} value={note} onChange={event => {setNote(event.target.value); setNoteDirty(true); setNoteStatus(null);}} onBlur={() => {
        try {
          if (localScope && noteDirty) {
            writeLocalCaseDraft(window.localStorage, exercise.id, note, undefined, localScope);
            setNoteStatus(note.trim() ? 'saved' : 'cleared');
            setNoteDirty(false);
          }
        } catch { setNoteStatus(null); }
      }}/>
    </label>
    <p>{controls[locale].noteHelp}</p>
    <p role="status" aria-live="polite">{noteStatus === 'saved' ? controls[locale].noteSaved : noteStatus === 'cleared' ? controls[locale].noteCleared : ''}</p>
  </article>;
}

export default function Practice({exercise}: {exercise: PracticeCase}) {
  const {state} = useAccount();
  const session = state.status === 'ready' && hasConfirmedEmail(state.session) ? state.session : null;
  const localScope = state.status === 'ready' ? session?.user.id ?? 'guest' : null;
  const locale = useLocale();
  const t = exercise.copy[locale];
  return <main><section>
    <nav className="account-nav" aria-label={controls[locale].back}>
      <Link href="/cases">{controls[locale].back}</Link>
      <LanguageSelect/>
    </nav>
    <h1>{t.title}</h1>
    <LearningProgress module="cases" item={exercise.id} maximum={exercise.answers.length}>
      {(position, setPosition) => <Exercise key={localScope ?? 'loading'} exercise={exercise} position={position} localScope={localScope} onSelect={setPosition}/>}
    </LearningProgress>
  </section></main>;
}
