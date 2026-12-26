import { useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}

/** The site theme, kept in sync with the header toggle (<html data-theme>). */
export const useTheme = (): Theme =>
  useSyncExternalStore(
    subscribeTheme,
    () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'),
    () => 'light',
  );

function subscribeResize(cb: () => void) {
  addEventListener('resize', cb);
  return () => removeEventListener('resize', cb);
}

/** Factor by which the page is enlarged on big screens (1 = 16px base size). */
export const useScale = (): number =>
  useSyncExternalStore(subscribeResize, () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16, () => 1);

const QUERY = '(prefers-reduced-motion: reduce)';
function subscribeMotion(cb: () => void) {
  const mq = matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

/** True on the server too, so nothing animates before the preference is known. */
export const useReducedMotion = (): boolean =>
  useSyncExternalStore(subscribeMotion, () => matchMedia(QUERY).matches, () => true);
