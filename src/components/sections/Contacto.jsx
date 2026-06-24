import { Sparkles, ArrowUpRight } from 'lucide-react';
import Reveal from '../ui/Reveal';

const inputStyle = {
  background: 'rgba(255,255,255,.04)', border: '1px solid var(--line)', borderRadius: 12,
  padding: '15px 18px', color: '#fff', fontFamily: 'Inter', fontSize: '.95rem',
  outline: 'none', resize: 'vertical',
};

export default function Contacto() {
  const handle = e => {
    e.preventDefault();
    alert('¡Gracias! Tu solicitud fue registrada (demo sin backend).');
    e.target.reset();
  };

  return (
    <section id="contacto">
      <div className="container">
        <div style={{
          position: 'relative', borderRadius: 28, overflow: 'hidden',
          border: '1px solid var(--line)', padding: 'clamp(36px,5vw,70px)',
          background: 'linear-gradient(150deg, var(--navy-700), var(--navy-900))',
        }}>
          <div className="orb" style={{ width: 340, height: 340, top: '-30%', right: '-10%', background: 'var(--gold)', opacity: .2 }} />
          <div style={{
            position: 'relative', display: 'grid', gap: 50,
            gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
          }}>
            <Reveal>
              <div>
                <span className="eyebrow"><Sparkles size={15} /> Hablemos</span>
                <h2 style={{ fontSize: 'clamp(1.9rem,4vw,2.8rem)' }}>
                  Tu próximo paso empieza con una <span className="gold-text">conversación</span>.
                </h2>
                <p style={{ color: '#9FAAC0', marginTop: 18, lineHeight: 1.7 }}>
                  Cuéntanos tu reto y un consultor te contactará para agendar un diagnóstico inicial sin costo.
                </p>
              </div>
            </Reveal>
            <Reveal delay={.15}>
              <form onSubmit={handle} style={{ display: 'grid', gap: 16 }}>
                {['Nombre completo', 'Empresa', 'Correo electrónico'].map(p => (
                  <input key={p} required placeholder={p} style={inputStyle} />
                ))}
                <textarea required placeholder="¿Cómo podemos ayudarte?" rows={4} style={inputStyle} />
                <button className="btn btn-primary" style={{ justifyContent: 'center' }}>
                  Enviar solicitud <ArrowUpRight size={18} />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}