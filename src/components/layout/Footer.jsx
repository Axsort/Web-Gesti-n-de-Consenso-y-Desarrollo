export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', padding: '50px 0' }}>
      <div className="container" style={{
        display: 'flex', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 20, alignItems: 'center',
      }}>
        <div style={{ fontFamily: 'Sora', fontWeight: 700 }}>
          Gestión de Consenso <span className="gold-text">&</span> Desarrollo
        </div>
        <p style={{ color: '#6F7C93', fontSize: '.85rem' }}>
          © {new Date().getFullYear()} GC&D. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}