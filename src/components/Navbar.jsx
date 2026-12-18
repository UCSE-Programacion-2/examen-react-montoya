import { useCart } from '../context/CartContext';

export default function Navbar({ vista, onCambiarVista }) {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="brand"
          href="#catalogo"
          onClick={(e) => {
            e.preventDefault();
            onCambiarVista('catalogo');
          }}
        >
          <img className="brand-logo" src="/assets/logo.svg" alt="" width="44" height="44" />
          <span className="brand-name">Cava &amp; Tabla</span>
        </a>

        <nav className="main-nav" aria-label="Navegación principal">
          <ul className="nav-list">
            <li>
              <button
                type="button"
                className="nav-link nav-boton"
                aria-current={vista === 'catalogo' ? 'page' : undefined}
                onClick={() => onCambiarVista('catalogo')}
              >
                Catálogo
              </button>
            </li>
            <li>
              <button
                type="button"
                className="nav-link nav-boton"
                aria-current={vista === 'carrito' ? 'page' : undefined}
                onClick={() => onCambiarVista('carrito')}
              >
                Carrito <span className="cart-count">{totalItems}</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
