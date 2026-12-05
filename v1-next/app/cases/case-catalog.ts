import type {Locale} from '../messages';
import catalog from './case-catalog.generated.json';

export const caseCategories = catalog.categories;

export type PracticeCase = {
  category: string;
  id: string;
  answers: readonly string[];
  correct: string;
  sourceUrl: string | null;
  law: Record<Locale, string>;
  copy: Record<Locale, {
    title: string;
    scenario: string;
    question: string;
    choices: readonly string[];
    explanation: string;
  }>;
};

export const cases: readonly PracticeCase[] = catalog.cases;
