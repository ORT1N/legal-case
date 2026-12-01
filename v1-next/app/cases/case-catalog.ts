import type {Locale} from '../messages';
import {laborCase} from './wage-delay';
import {consumerCases} from './consumer-cases';

export const caseCategories = ['labor', 'consumer'] as const;

export type PracticeCase = {
  category: typeof caseCategories[number];
  id: string;
  answers: readonly string[];
  correct: string;
  source: string;
  copy: Record<Locale, {
    title: string;
    scenario: string;
    question: string;
    choices: readonly string[];
    explanation: string;
    source: string;
  }>;
};

export const cases: readonly PracticeCase[] = [
  laborCase,
  {
    id: 'lc-2',
    category: 'labor',
    answers: ['14', '15', '16', '18'],
    correct: '16',
    source: 'https://www.gov.kz/org/sud/documents/details/44690',
    copy: {
      kk: {
        title: 'Еңбек шартын жасау жасы',
        scenario: 'Оқушы жазғы демалыс кезінде жұмыс істегісі келеді. Ол еңбек шартын жасауға қатысты жалпы жас талабын анықтайды.',
        question: 'ҚР Еңбек кодексінің 31-бабының 1-тармағы бойынша еңбек шартын жалпы тәртіппен неше жастан бастап жасауға болады?',
        choices: ['14 жастан', '15 жастан', '16 жастан', '18 жастан'],
        explanation: 'Жалпы жас шегі — 16 жас. 31-баптың 2-тармағында бұдан ерте жаста еңбек шартын жасауға болатын жекелеген жағдайлар көрсетілген.',
        source: 'Ресми дереккөз · ҚР Еңбек кодексі, 31-бап',
      },
      ru: {
        title: 'Возраст для заключения трудового договора',
        scenario: 'Школьник хочет работать на летних каникулах. Он выясняет, какой возраст требуется для заключения трудового договора по общему правилу.',
        question: 'С какого возраста можно заключить трудовой договор по общему правилу пункта 1 статьи 31 Трудового кодекса РК?',
        choices: ['С 14 лет', 'С 15 лет', 'С 16 лет', 'С 18 лет'],
        explanation: 'Общий возрастной порог — 16 лет. Пункт 2 статьи 31 предусматривает отдельные случаи, когда договор можно заключить раньше.',
        source: 'Официальный источник · Трудовой кодекс РК, статья 31',
      },
      en: {
        title: 'Age for entering into an employment contract',
        scenario: 'A school student wants a summer job and looks up the general minimum age for entering into an employment contract.',
        question: 'What is the general minimum age under Article 31(1) of the Kazakhstan Labour Code?',
        choices: ['14 years', '15 years', '16 years', '18 years'],
        explanation: 'The general minimum age is 16. Article 31(2) sets out specific circumstances in which a person can enter into a contract at a younger age.',
        source: 'Official source · Kazakhstan Labour Code, Article 31 (Russian)',
      },
    },
  },
  ...consumerCases,
];
