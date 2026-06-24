import { useEffect, useRef } from 'react';

export default function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      let n = 0; const step = to / 60;
      const t = setInterval(() => {
        n += step;
        if (n >= to) { n = to; clearInterval(t); }
        el.textContent = Math.floor(n) + suffix;
      }, 16);
      io.disconnect();
    }, { threshold: .6 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}