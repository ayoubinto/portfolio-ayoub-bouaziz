import { useEffect, useState } from 'react';

// Anime un nombre de 0 jusqu'à sa valeur finale.
// Accepte une chaîne comme '97 %' ou '7' : seul le nombre est animé, le reste est conservé.
export default function useCountUp(value, duration = 1400) {
  const match = String(value).match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);
  const [display, setDisplay] = useState(match ? `${match[1]}0${match[3]}` : value);

  useEffect(() => {
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return undefined;
    }
    const [, prefix, num, suffix] = match;
    const target = parseFloat(num.replace(',', '.'));
    const decimals = (num.split(/[.,]/)[1] || '').length;
    let start;
    let frame;
    const step = (t) => {
      if (start === undefined) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - (1 - p) ** 3;
      const current = (target * eased).toFixed(decimals).replace('.', ',');
      setDisplay(`${prefix}${current}${suffix}`);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return display;
}
