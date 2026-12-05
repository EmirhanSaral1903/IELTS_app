/* pwa.js — service worker kaydı ve "Uygulamayı yükle" isteği
   beforeinstallprompt olayı sayfa açılır açılmaz gelebilir; Ayarlar ekranı daha sonra açılsa da
   kullanabilmek için olay burada saklanır. */
import { useState, useEffect } from 'react';

let deferred = null;
const listeners = new Set();
const emit = () => listeners.forEach(fn => fn());

export const isStandalone = () =>
  (typeof window !== 'undefined') && (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export const initPWA = () => {
  if (typeof window === 'undefined') return;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; emit(); });
  window.addEventListener('appinstalled', () => { deferred = null; emit(); });
  /* Service worker yalnızca derlenmiş sürümde (Vercel) kaydedilir; geliştirme sunucusunda önbellek karışıklığı olmasın */
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); });
  }
};

export const useInstall = () => {
  const [, force] = useState(0);
  useEffect(() => { const fn = () => force(n => n + 1); listeners.add(fn); return () => listeners.delete(fn); }, []);
  return {
    canPrompt: !!deferred,
    installed: isStandalone(),
    ios: isIOS(),
    prompt: async () => {
      if (!deferred) return false;
      const e = deferred; deferred = null; emit();
      e.prompt();
      const r = await e.userChoice.catch(() => null);
      return r?.outcome === 'accepted';
    }
  };
};
