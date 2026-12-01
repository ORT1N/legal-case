import {cases} from '../cases/case-catalog';
import Dashboard from './dashboard';

const exercises = cases.map(({id, copy}) => ({
  id,
  title: {kk: copy.kk.title, ru: copy.ru.title, en: copy.en.title},
}));

export default function ProfilePage() {
  return <Dashboard exercises={exercises}/>;
}
