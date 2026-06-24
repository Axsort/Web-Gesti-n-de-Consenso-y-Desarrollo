import { Target } from 'lucide-react';
import Reveal from '../ui/Reveal';
import ServiceCard from '../ui/ServiceCard';
import { services } from '../../data/services';

export default function Servicios() {
  return (
    <section id="servicios">
      <div className="container">
        <Reveal>
          <span className="eyebrow"><Target size={15} /> Lo que hacemos</span>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', maxWidth: 680 }}>
            Un equipo multidisciplinario para resolver <span className="gold-text">casi cualquier reto</span>.
          </h2>
        </Reveal>
        <div className="grid-auto" style={{ marginTop: 56 }}>
          {services.map((it, i) => (<ServiceCard key={it.title} {...it} idx={i} />))}
        </div>
      </div>
    </section>
  );
}