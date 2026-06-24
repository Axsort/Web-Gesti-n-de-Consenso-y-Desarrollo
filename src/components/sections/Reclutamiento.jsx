import { Users, ShieldCheck, TrendingUp } from 'lucide-react';
import Reveal from '../ui/Reveal';

const points = ['Atracción y filtrado especializado', 'Evaluación por competencias', 'Garantía de reemplazo'];

export default function Reclutamiento() {
  return (
    <section id="reclutamiento">
      <div className="container" style={{
        display: 'grid', gap: 60,
        gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', alignItems: 'center',
      }}>
        <Reveal>
          <div>
            <span className="eyebrow"><Users size={15} /> Reclutamiento de personal</span>
            <h2 style={{ fontSize: 'clamp(1.9rem,3.5vw,2.8rem)', marginBottom: 20 }}>
              Encontramos al <span className="gold-text">talento correcto</span>, no solo un currículum.
            </h2>
            <p style={{ color: '#9FAAC0', lineHeight: 1.7, marginBottom: 30 }}>
              Diseñamos procesos de selección rigurosos: definición de perfil, headhunting,
              evaluación psicométrica y técnica, hasta la integración del candidato a tu cultura.
            </p>
            {points.map(t => (
              <div key={t} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
                <ShieldCheck size={20} color="var(--teal-bright)" />
                <span style={{ color: '#D4DBE8' }}>{t}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={.15}>
          <div style={{
            position: 'relative', borderRadius: 24, overflow: 'hidden',
            border: '1px solid var(--line)',
            background: 'linear-gradient(160deg, var(--navy-700), var(--navy-900))',
            padding: 40, minHeight: 340,
          }}>
            <div className="orb" style={{ width: 260, height: 260, top: '-40%', right: '-20%', background: 'var(--teal)', opacity: .4 }} />
            <div style={{ position: 'relative' }}>
              <TrendingUp size={40} color="var(--gold)" />
              <h3 style={{ fontSize: '1.5rem', margin: '20px 0 10px' }}>Tasa de retención del 92%</h3>
              <p style={{ color: '#9FAAC0' }}>
                de los candidatos colocados continúan en la empresa después de su primer año.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}