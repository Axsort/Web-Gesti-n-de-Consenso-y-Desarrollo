import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

const links = ['Servicios', 'Reclutamiento', 'Testimonios', 'Proceso', 'Contacto'];

export default function Nav() {
  const [open, setOpen] = useState(false);
  useBodyScrollLock(open);

  return (
    <>
      <motion.header
        className="nav-wrap"
        initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: .9, ease: [.16, 1, .3, 1] }}
      >
        <div className="container nav-inner">
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, zIndex: 101 }}>
            <span style={{
              width: 38, height: 38, borderRadius: 11, display: 'grid', placeItems: 'center',
              background: 'linear-gradient(135deg,var(--gold),var(--teal))', color: '#06142E',
              fontWeight: 800, fontFamily: 'Sora',
            }}>G</span>
            <span style={{ fontFamily: 'Sora', fontSize: '1.05rem' }}>
              GC<span className="gold-text">&</span>D
            </span>
          </a>

          <nav className="nav-links">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
            ))}
          </nav>

          <a href="#contacto" className="btn btn-primary nav-cta">
            Agendar <ArrowUpRight size={17} />
          </a>

          <button className="burger" onClick={() => setOpen(o => !o)} aria-label="Menú">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: .5, ease: [.16, 1, .3, 1] }}
          >
            {links.map((l, i) => (
              <motion.a key={l} href={`#${l.toLowerCase()}`} className="mobile-link"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: .15 + i * .08 }}
              >{l}</motion.a>
            ))}
            <motion.a href="#contacto" onClick={() => setOpen(false)}
              className="btn btn-primary"
              style={{ marginTop: 30, justifyContent: 'center' }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .55 }}
            >Agendar diagnóstico <ArrowUpRight size={18} /></motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}