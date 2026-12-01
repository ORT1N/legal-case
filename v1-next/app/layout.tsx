import './globals.css';
import type {ReactNode} from 'react';
import Pwa from './pwa';
import {LocaleProvider} from './locale';
import {ThemeProvider} from './theme';

export const metadata = {title: 'LEGAL CASE', manifest: '/manifest.webmanifest'};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="kk"><body>
    <LocaleProvider><ThemeProvider><Pwa/>{children}</ThemeProvider></LocaleProvider>
  </body></html>;
}
