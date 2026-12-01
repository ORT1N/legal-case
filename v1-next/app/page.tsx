import Home from './home';
import {cases} from './cases/case-catalog';

const caseTitles = cases.map(({id, copy}) => ({
  id,
  titles: {kk: copy.kk.title, ru: copy.ru.title, en: copy.en.title},
}));

export default function Page() {
  return <Home caseTitles={caseTitles}/>;
}
