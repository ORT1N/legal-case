import './globals.css';
import type {ReactNode} from 'react';
import Pwa from './pwa';
import {LocaleProvider} from './locale';
import {ThemeProvider} from './theme';
import SharedNavigation from './shared-navigation';
import {SITE_BASE_PATH, sitePath} from '../lib/site-path';

export const metadata = {
  title: 'LEGAL CASE',
  manifest: sitePath('/manifest.webmanifest'),
  ...(SITE_BASE_PATH.endsWith('/candidate') ? {robots: {index: false, follow: false}} : {}),
};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="kk"><body>
    <LocaleProvider><ThemeProvider><Pwa/><SharedNavigation/>{children}</ThemeProvider></LocaleProvider>
  </body></html>;
}
