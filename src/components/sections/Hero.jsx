import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import Reveal from '../ui/Reveal';
import Counter from '../ui/Counter';

const stats = [['+12', 'Años de experiencia'], ['+340', 'Proyectos entregados'], ['98%', 'Clientes que regresan']];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 140]);

  return (
    <section id="home" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      paddingTop: 120, overflow: 'hidden',
    }}>
      <motion.div className="orb" style={{ y, width: 520, height: 520, top: '-8%', right: '-8%', background: 'var(--teal)' }} />
      <motion.div className="orb" style={{ width: 420, height: 420, bottom: '-12%', left: '-6%', background: 'var(--gold)', opacity: .22 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <Reveal>
          <span className="eyebrow"><Sparkles size={15} /> Consultoría empresarial integral</span>
        </Reveal>
        <Reveal delay={.1}>
          <h1 style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)', fontWeight: 800, maxWidth: 900 }}>
            Convertimos la complejidad <br /> de tu empresa en una <span className="gold-text">ventaja competitiva</span>.
          </h1>
        </Reveal>
        <Reveal delay={.2}>
          <p style={{ marginTop: 26, maxWidth: 560, fontSize: '1.12rem', color: '#AEB9CC', lineHeight: 1.7 }}>
            En <b style={{ color: '#fff' }}>Gestión de Consenso y Desarrollo</b> acompañamos a pequeñas,
            medianas y grandes empresas resolviendo retos de administración, capital humano,
            finanzas, marketing, legal y tecnología.
          </p>
        </Reveal>
        <Reveal delay={.3}>
          <div style={{ display: 'flex', gap: 16, marginTop: 38, flexWrap: 'wrap' }}>
            <a href="#servicios" className="btn btn-primary">Explorar servicios <ArrowUpRight size={18} /></a>
            <a href="#contacto" className="btn btn-ghost">Diagnóstico gratuito</a>
          </div>
        </Reveal>
        <Reveal delay={.45}>
          <div style={{ display: 'flex', gap: 50, marginTop: 70, flexWrap: 'wrap' }}>
            {stats.map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'Sora', fontSize: '2.4rem', fontWeight: 700 }} className="gold-text">
                  <Counter to={parseInt(n.replace(/\D/g, ''))} suffix={n.replace(/[0-9]/g, '')} />
                </div>
                <div style={{ color: '#8B97AD', fontSize: '.9rem', marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}