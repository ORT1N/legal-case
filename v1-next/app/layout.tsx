import './globals.css';
import type {ReactNode} from 'react';
import Pwa from './pwa';
import {LocaleProvider} from './locale';
import SharedNavigation from './shared-navigation';
import SiteFooter from './site-footer';
import AppearanceProvider from './appearance-provider';
import {SITE_BASE_PATH, sitePath} from '../lib/site-path';

export const metadata = {
  title: 'LEGAL CASE',
  manifest: sitePath('/manifest.webmanifest'),
  ...(SITE_BASE_PATH.endsWith('/candidate') ? {robots: {index: false, follow: false}} : {}),
};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="kk" data-theme="dark"><body>
    <LocaleProvider><AppearanceProvider><Pwa/><SharedNavigation/>{children}<SiteFooter/></AppearanceProvider></LocaleProvider>
  </body></html>;
}
