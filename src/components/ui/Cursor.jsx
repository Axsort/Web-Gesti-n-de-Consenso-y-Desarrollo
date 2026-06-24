import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    const move = e => {
      if (!dot.current) return;
      dot.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      ring.current.style.transform = `translate(${e.clientX - 19}px, ${e.clientY - 19}px)`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}