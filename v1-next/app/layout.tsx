import './globals.css';
import Pwa from './pwa';
import {LocaleProvider} from './locale';
export const metadata={title:'LEGAL CASE',manifest:'/manifest.webmanifest'};
import type {ReactNode} from 'react';
export default function Layout({children}:{children:ReactNode}){return <html lang="kk"><body><LocaleProvider><Pwa/>{children}</LocaleProvider></body></html>}
