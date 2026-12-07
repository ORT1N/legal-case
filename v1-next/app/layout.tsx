import './globals.css';
import type {ReactNode} from 'react';
import Pwa from './pwa';
import {LocaleProvider} from './locale';
import {ThemeProvider} from './theme';
import {sitePath} from '../lib/site-path';

export const metadata = {title: 'LEGAL CASE', manifest: sitePath('/manifest.webmanifest')};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="kk"><body>
    <LocaleProvider><ThemeProvider><Pwa/>{children}</ThemeProvider></LocaleProvider>
  </body></html>;
}
