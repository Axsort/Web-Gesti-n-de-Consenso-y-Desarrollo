import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { testimonials } from '../../data/testimonials';

export default function Testimonios() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const count = testimonials.length;

  const go = useCallback((n) => {
    setDir(n > i ? 1 : -1);
    setI((n + count) % count);
  }, [i, count]);

  const next = useCallback(() => { setDir(1); setI(p => (p + 1) % count); }, [count]);
  const prev = () => { setDir(-1); setI(p => (p - 1 + count) % count); };

  // Auto-play
  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const t = testimonials[i];

  return (
    <section id="testimonios" style={{ background: 'var(--navy-800)' }}>
      <div className="container">
        <Reveal>
          <span className="eyebrow"><Quote size={15} /> Casos de éxito</span>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', maxWidth: 620, marginBottom: 50 }}>
            Lo que dicen las empresas que <span className="gold-text">confían en nosotros</span>.
          </h2>
        </Reveal>

        <Reveal delay={.1}>
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={i}
                className="testi-card"
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: .5, ease: [.16, 1, .3, 1] }}
              >
                <Quote size={42} color="var(--gold)" style={{ opacity: .5, marginBottom: 20 }} />
                <p className="testi-quote">"{t.quote}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 34 }}>
                  <div style={{
                    width: 54, height: 54, borderRadius: '50%', display: 'grid', placeItems: 'center',
                    background: 'linear-gradient(135deg,var(--gold),var(--teal))',
                    color: 'var(--navy-900)', fontWeight: 700, fontFamily: 'Sora',
                  }}>{t.initials}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.name}</div>
                    <div style={{ color: '#8B97AD', fontSize: '.88rem' }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: 32, flexWrap: 'wrap', gap: 20,
        }}>
          <div className="testi-dots">
            {testimonials.map((_, idx) => (
              <button key={idx} aria-label={`Testimonio ${idx + 1}`}
                className={`testi-dot ${idx === i ? 'active' : ''}`}
                onClick={() => go(idx)} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="testi-arrow" onClick={prev} aria-label="Anterior"><ChevronLeft size={22} /></button>
            <button className="testi-arrow" onClick={next} aria-label="Siguiente"><ChevronRight size={22} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}