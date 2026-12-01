import {notFound} from 'next/navigation';
import Profile from './profile';
export const dynamic='force-dynamic';
export default function Page(){if(process.env.NODE_ENV==='production')notFound();return <Profile/>}
