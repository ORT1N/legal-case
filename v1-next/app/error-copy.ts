import type {Locale} from './messages';

type ErrorCopy = {title: string; description: string; retry: string; home: string};

export const errorCopy = {
  kk: {
    title: 'Бұл бөлімді ашу мүмкін болмады',
    description: 'Күтпеген қате шықты. Әрекетті қайталап көріңіз немесе басты бетке өтіңіз.',
    retry: 'Қайталап көру', home: 'Басты бет',
  },
  ru: {
    title: 'Не удалось открыть этот раздел',
    description: 'Произошла непредвиденная ошибка. Попробуйте снова или перейдите на главную страницу.',
    retry: 'Попробовать снова', home: 'Главная',
  },
  en: {
    title: 'This section could not be opened',
    description: 'An unexpected error occurred. Try again or return to the home page.',
    retry: 'Try again', home: 'Home',
  },
} satisfies Record<Locale, ErrorCopy>;
