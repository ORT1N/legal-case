'use client';
import {useEffect} from 'react';
import {sitePath} from '../lib/site-path';

export default function Pwa() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.register(sitePath('/sw.js'), {scope: sitePath('/')}).catch(() => {});
    }
  }, []);
  return null;
}
