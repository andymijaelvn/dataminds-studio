import './Mockups.css';

// Pantallas de ejemplo dibujadas con código (sin imágenes), una por tipo de proyecto.

function Bar({ w = '80%', h = 8, c = '#eaf6fb' }) {
  return <span className="mk-bar" style={{ width: w, height: h, background: c }} />;
}

function Window({ children, dark = false, title, action }) {
  return (
    <div className={`mk-win ${dark ? 'mk-win--dark' : ''}`}>
      <div className="mk-win__top">
        <i /><i /><i />
        {title && <span className="mk-win__title">{title}</span>}
        {action && <span className="mk-win__action">{action}</span>}
      </div>
      <div className="mk-win__body">{children}</div>
    </div>
  );
}

export function Resto() {
  return (
    <Window title="TU RESTAURANTE" action="Reservar">
      <div className="mk-row">
        <div className="mk-photo" style={{ background: '#08304d' }}>
          <span className="mk-plate" />
        </div>
        <div className="mk-col">
          <Bar w="70%" h={10} />
          <Bar w="95%" h={6} c="#2e4a5e" />
          <Bar w="60%" h={6} c="#2e4a5e" />
          <div className="mk-menu">
            <span>Lomo saltado</span><b>S/ 38</b>
            <span>Ceviche</span><b>S/ 42</b>
            <span>Ají de gallina</span><b>S/ 32</b>
          </div>
        </div>
      </div>
    </Window>
  );
}

export function Tienda() {
  const items = [['#0b98a6', 'S/ 89'], ['#08304d', 'S/ 120'], ['#ff7a5c', 'S/ 65'], ['#3fd8e2', 'S/ 140'], ['#1d4e89', 'S/ 75'], ['#8ff5f8', 'S/ 99']];
  return (
    <Window title="TU TIENDA" action="Carrito (2)">
      <div className="mk-grid3">
        {items.map(([c, p], i) => (
          <div className="mk-prod" key={i}>
            <span style={{ background: c }} />
            <b>{p}</b>
          </div>
        ))}
      </div>
    </Window>
  );
}

export function Inventario() {
  const rows = [['45%', 'Bajo', '#ff7a5c'], ['60%', 'OK', '#8ff5f8'], ['38%', 'OK', '#8ff5f8'], ['52%', 'Pedir', '#ffb547'], ['41%', 'OK', '#8ff5f8']];
  return (
    <Window dark title="INVENTARIO" action="+ Producto">
      <div className="mk-col" style={{ gap: 8 }}>
        {rows.map(([w, s, c], i) => (
          <div className="mk-trow" key={i}>
            <Bar w={w} h={7} c="#4d6b80" />
            <span className="mk-chip" style={{ background: c }}>{s}</span>
          </div>
        ))}
      </div>
    </Window>
  );
}

export function Panel() {
  const bars = [30, 45, 38, 60, 55, 78, 92];
  return (
    <Window title="PANEL DE VENTAS" action="Hoy">
      <div className="mk-col" style={{ height: '100%' }}>
        <div className="mk-kpis">
          <span>Ventas</span><span>Clientes</span><span className="is-on">Metas</span>
        </div>
        <div className="mk-chart">
          {bars.map((h, i) => (
            <span key={i} style={{ height: `${h}%`, background: i === bars.length - 1 ? '#ff7a5c' : '#0b98a6' }} />
          ))}
        </div>
      </div>
    </Window>
  );
}

export function Citas() {
  const cells = Array.from({ length: 21 });
  return (
    <Window title="TU CLÍNICA" action="Enero">
      <div className="mk-cal">
        {cells.map((_, i) => (
          <span key={i} className={i === 9 ? 'is-red' : i === 18 ? 'is-ink' : ''} />
        ))}
      </div>
    </Window>
  );
}

export function Landing() {
  return (
    <div className="mk-landing">
      <Bar w="85%" h={18} c="#03060a" />
      <Bar w="60%" h={18} c="#03060a" />
      <Bar w="70%" h={8} c="rgba(3,6,10,.35)" />
      <span className="mk-cta">Escríbenos por WhatsApp</span>
    </div>
  );
}

export const MOCKS = { resto: Resto, tienda: Tienda, inventario: Inventario, panel: Panel, citas: Citas, landing: Landing };
