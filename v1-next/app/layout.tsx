import './globals.css';
import Pwa from './pwa';
export const metadata={title:'LEGAL CASE',manifest:'/manifest.webmanifest'};
import type {ReactNode} from 'react';
export default function Layout({children}:{children:ReactNode}){return <html lang="kk"><body><Pwa/>{children}</body></html>}
