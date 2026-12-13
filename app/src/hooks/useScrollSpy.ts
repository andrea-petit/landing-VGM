import { useEffect, useState } from 'react';

/**
 * Devuelve el id de la sección visible en la banda central del viewport.
 */
export function useScrollSpy(ids: string[], offsetRatio = 0.45) {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: `-${Math.round(offsetRatio * 100)}% 0px -${Math.round(
          (1 - offsetRatio - 0.08) * 100,
        )}% 0px`,
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, offsetRatio]);

  return activeId;
}
