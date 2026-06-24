import Cursor from './components/ui/Cursor';
import Nav from './components/layout/Nav';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Servicios from './components/sections/Servicios';
import Reclutamiento from './components/sections/Reclutamiento';
import Testimonios from './components/sections/Testimonios';
import Proceso from './components/sections/Proceso';
import Comercio from './components/sections/Comercio';
import Contacto from './components/sections/Contacto';
import './styles/index.css';

export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Servicios />
        <Reclutamiento />
        <Testimonios />
        <Proceso />
        <Comercio />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}