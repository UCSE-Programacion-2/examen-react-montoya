import { useState } from 'react';
import { PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartView from './components/CartView';

export default function App() {
  const [vista, setVista] = useState('catalogo');
  const [rubroFiltro, setRubroFiltro] = useState('');

  const productosVisibles = rubroFiltro
    ? PRODUCTS.filter((p) => p.rubro === rubroFiltro)
    : PRODUCTS;

  return (
    <>
      <Navbar vista={vista} onCambiarVista={setVista} />

      <main className="site-main">
        {vista === 'catalogo' ? (
          <section className="section">
            <div className="container">
              <span className="eyebrow">Cava &amp; Tabla · Evaluación React</span>
              <h1>Catálogo de Vinos, Quesos &amp; Tablas</h1>
              <p>
                Combo Maridaje Perfecto: llevando al menos 1 producto de <strong>Vinoteca</strong>{' '}
                y 1 de <strong>Quesería</strong>, obtenés un <strong>10% de descuento</strong>.
              </p>

              <div style={{ display: 'flex', gap: '0.5rem', marginBlock: '1rem' }}>
                <button
                  type="button"
                  className={rubroFiltro === '' ? 'btn btn-primary' : 'btn btn-outline-dark'}
                  onClick={() => setRubroFiltro('')}
                >
                  Todos
                </button>
                <button
                  type="button"
                  className={rubroFiltro === 'vinoteca' ? 'btn btn-primary' : 'btn btn-outline-dark'}
                  onClick={() => setRubroFiltro('vinoteca')}
                >
                  Vinoteca
                </button>
                <button
                  type="button"
                  className={rubroFiltro === 'queseria' ? 'btn btn-primary' : 'btn btn-outline-dark'}
                  onClick={() => setRubroFiltro('queseria')}
                >
                  Quesería
                </button>
              </div>

              <ul className="products-grid">
                {productosVisibles.map((producto) => (
                  <ProductCard key={producto._id} producto={producto} />
                ))}
              </ul>
            </div>
          </section>
        ) : (
          <CartView onVolver={() => setVista('catalogo')} />
        )}
      </main>
    </>
  );
}
