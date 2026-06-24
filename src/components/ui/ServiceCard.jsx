import { useRef } from 'react';
import Reveal from './Reveal';

export default function ServiceCard({ icon: Icon, title, desc, idx }) {
  const ref = useRef(null);
  const onMove = e => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - .5;
    const py = (e.clientY - r.top) / r.height - .5;
    ref.current.style.transform =
      `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg) translateY(-6px)`;
  };
  const reset = () => { ref.current.style.transform = ''; };

  return (
    <Reveal delay={idx * .07}>
      <div ref={ref} onMouseMove={onMove} onMouseLeave={reset}
        style={{
          background: 'linear-gradient(160deg, rgba(255,255,255,.05), rgba(255,255,255,.01))',
          border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: '34px 30px',
          transition: 'transform .35s var(--ease)', height: '100%', cursor: 'pointer',
        }}>
        <div style={{
          width: 54, height: 54, borderRadius: 14, display: 'grid', placeItems: 'center',
          background: 'rgba(200,164,92,.12)', color: 'var(--gold)', marginBottom: 22,
        }}>
          <Icon size={26} />
        </div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: 12 }}>{title}</h3>
        <p style={{ color: '#9FAAC0', fontSize: '.95rem', lineHeight: 1.65 }}>{desc}</p>
      </div>
    </Reveal>
  );
}