import { Package } from 'lucide-react';
import Reveal from '../ui/Reveal';

export default function Comercio() {
  return (
    <section id="nosotros" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div className="container">
        <Reveal>
          <div style={{
            display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap',
            border: '1px solid var(--line)', borderRadius: 16, padding: '24px 28px',
            background: 'rgba(255,255,255,.02)',
          }}>
            <Package size={28} color="var(--gold)" />
            <div style={{ flex: 1, minWidth: 240 }}>
              <h3 style={{ fontSize: '1.1rem' }}>También: compra-venta de artículos manufacturados</h3>
              <p style={{ color: '#8B97AD', fontSize: '.9rem', marginTop: 4 }}>
                Complementamos nuestros servicios con soluciones comerciales puntuales para tu empresa.
              </p>
            </div>
            <a href="#contacto" style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '.9rem' }}>
              Consultar →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}