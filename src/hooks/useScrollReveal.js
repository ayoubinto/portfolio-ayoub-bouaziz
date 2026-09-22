import { useEffect, useRef, useState } from 'react';

// Hook réutilisable pour déclencher une animation d'apparition
// lorsque l'élément entre dans le viewport (scroll reveal).
// Retourne [ref, visible] : attacher "ref" à l'élément à observer,
// puis utiliser "visible" pour ajouter/retirer une classe CSS.
export default function useScrollReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(node); // l'animation ne se joue qu'une seule fois
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, visible];
}
