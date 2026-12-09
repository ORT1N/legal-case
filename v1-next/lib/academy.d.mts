import type {Locale} from '../app/messages';

export type AcademyLesson = {
  id: string;
  category: string;
  status: 'published';
  title: Record<Locale, string>;
  scenario: Record<Locale, string>;
  question: Record<Locale, string>;
  choices: Record<Locale, readonly string[]>;
  correct: number;
  explanation: Record<Locale, string>;
  law: Record<Locale, string>;
  sourceUrl: string | null;
};

export const academyCategories: readonly {id: string; kk: string; ru: string; en: string}[];
export const lessons: readonly AcademyLesson[];
export function published(items?: readonly AcademyLesson[]): AcademyLesson[];
export function score(key: readonly unknown[], answers: readonly unknown[]): number | null;
export function progress(total: number, done: number): number | null;
export function countStartedLessons(answers: Readonly<Record<string, unknown>> | null | undefined, items?: readonly AcademyLesson[]): number;
