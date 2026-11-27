import { useEffect, useState } from 'react';

export function computeScrollPercent(scrollY: number, scrollHeight: number, clientHeight: number): number {
  const total = scrollHeight - clientHeight;
  if (total <= 0 || !Number.isFinite(total)) {
    return 0;
  }
  const raw = (scrollY / total) * 100;
  return Math.min(100, Math.max(0, raw));
}

export function useScrollProgress(): number {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      setProgress(computeScrollPercent(window.scrollY, doc.scrollHeight, doc.clientHeight));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return progress;
}
