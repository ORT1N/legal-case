import type {Locale} from '../messages';
import catalog from './case-catalog.generated.json';

export const caseCategories = catalog.categories;

export type PracticeCase = {
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'unrated';
  id: string;
  formats: readonly string[];
  estimatedMinutes: number;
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

export const cases = catalog.cases as readonly PracticeCase[];
