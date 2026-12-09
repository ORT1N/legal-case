import type {Locale} from './messages';

export const notFoundCopy = {
  kk: {
    title: 'Бет табылмады',
    description: 'Мекенжайды тексеріңіз немесе басты бетке өтіңіз.',
    home: 'Басты бет',
  },
  ru: {
    title: 'Страница не найдена',
    description: 'Проверьте адрес или перейдите на главную страницу.',
    home: 'Главная',
  },
  en: {
    title: 'Page not found',
    description: 'Check the address or return to the home page.',
    home: 'Home',
  },
} satisfies Record<Locale, {title: string; description: string; home: string}>;
