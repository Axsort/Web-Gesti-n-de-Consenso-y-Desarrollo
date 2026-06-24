import { Sparkles } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { steps } from '../../data/steps';

export default function Proceso() {
  return (
    <section id="proceso">
      <div className="container">
        <Reveal>
          <span className="eyebrow"><Sparkles size={15} /> Cómo trabajamos</span>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', maxWidth: 600 }}>
            Un método probado, <span className="gold-text">orientado a resultados</span>.
          </h2>
        </Reveal>
        <div style={{
          display: 'grid', gap: 22, marginTop: 56,
          gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
        }}>
          {steps.map(([n, t, d], idx) => (
            <Reveal key={n} delay={idx * .1}>
              <div style={{ borderTop: '2px solid var(--gold)', paddingTop: 24 }}>
                <div className="gold-text" style={{ fontFamily: 'Sora', fontSize: '2.6rem', fontWeight: 800 }}>{n}</div>
                <h3 style={{ fontSize: '1.3rem', margin: '10px 0 12px' }}>{t}</h3>
                <p style={{ color: '#9FAAC0', fontSize: '.93rem', lineHeight: 1.6 }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}