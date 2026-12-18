import { useCart } from '../context/CartContext';
import { formatPrice } from './ProductCard';

const NOMBRE_RUBRO = {
  vinoteca: 'Vinoteca',
  queseria: 'Quesería',
};

export default function CartView({ onVolver }) {
  const { cart, subtotal, descuento, total, comboActivo, updateQty, removeItem, clearCart } =
    useCart();

  return (
    <section className="section">
      <div className="container">
        <h1>Tu Carrito</h1>

        {cart.length === 0 ? (
          <div className="carrito-vacio">
            <p>Tu carrito está vacío. Agregá productos del catálogo para armar tu pedido.</p>
            <button type="button" className="btn btn-primary" onClick={onVolver}>
              Volver al catálogo
            </button>
          </div>
        ) : (
          <div className="carrito-layout">
            <ul className="carrito-lista">
              {cart.map((item) => (
                <li key={item.id} className="carrito-item">
                  <img
                    className="carrito-item-img"
                    src={item.image}
                    alt=""
                    width="72"
                    height="72"
                  />
                  <div className="carrito-item-info">
                    <span className={`badge badge-${item.rubro}`}>
                      {NOMBRE_RUBRO[item.rubro] ?? item.rubro}
                    </span>
                    <h3>{item.name}</h3>
                    <p>Precio unitario: {formatPrice(item.price)}</p>
                  </div>

                  <div className="cantidad-control">
                    <button
                      type="button"
                      disabled={item.cantidad <= 1}
                      onClick={() => updateQty(item.id, -1)}
                      aria-label={`Quitar una unidad de ${item.name}`}
                    >
                      −
                    </button>
                    <output>{item.cantidad}</output>
                    <button
                      type="button"
                      disabled={item.cantidad >= item.stock}
                      onClick={() => updateQty(item.id, 1)}
                      aria-label={`Sumar una unidad de ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <strong>{formatPrice(item.price * item.cantidad)}</strong>

                  <button
                    type="button"
                    className="btn-eliminar"
                    onClick={() => removeItem(item.id)}
                  >
                    🗑 Eliminar
                  </button>
                </li>
              ))}
            </ul>

            <aside className="carrito-resumen">
              <h2>Resumen del pedido</h2>
              <p>Subtotal: {formatPrice(subtotal)}</p>
              <p>
                Combo Maridaje Perfecto (−10%):{' '}
                {comboActivo ? `−${formatPrice(descuento)}` : 'No aplicado'}
              </p>
              <p>
                <strong>Total: {formatPrice(total)}</strong>
              </p>
              <button type="button" className="btn btn-outline-dark" onClick={clearCart}>
                Vaciar carrito
              </button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
