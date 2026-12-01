import {notFound} from 'next/navigation';
import Demo from './workspace';
export const dynamic='force-dynamic';
export default function Page(){if(process.env.NODE_ENV==='production')notFound();return <Demo/>}
