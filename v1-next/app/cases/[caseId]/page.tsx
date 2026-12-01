import {notFound} from 'next/navigation';
import {cases} from '../case-catalog';
import Practice from '../practice';

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({id}) => ({caseId: id}));
}

export default async function CasePage({params}: {params: Promise<{caseId: string}>}) {
  const {caseId} = await params;
  const exercise = cases.find(({id}) => id === caseId);
  if (!exercise) notFound();

  return <Practice key={exercise.id} exercise={exercise}/>;
}
