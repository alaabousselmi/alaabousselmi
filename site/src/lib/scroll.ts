import type Lenis from 'lenis';
export const scroll: { lenis: Lenis | null } = { lenis: null };
export function lockScroll(lock: boolean) {
  if (lock) scroll.lenis?.stop(); else scroll.lenis?.start();
  document.documentElement.style.overflow = lock ? 'hidden' : '';
}
