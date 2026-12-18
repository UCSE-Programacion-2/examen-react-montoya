import { useCart } from '../context/CartContext';

const NOMBRE_RUBRO = {
  vinoteca: 'Vinoteca',
  queseria: 'Quesería',
};

export function formatPrice(valor) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(valor);
}

export default function ProductCard({ producto }) {
  const { cart, addToCart } = useCart();
  const enCarrito = cart.find((item) => item.id === producto._id)?.cantidad ?? 0;
  const sinStock = enCarrito >= producto.stock;

  return (
    <li className="product-card">
      <div className="product-img">
        <img src={producto.image} alt={producto.name} width="150" height="150" loading="lazy" />
      </div>

      <div className="product-body">
        <span className={`badge badge-${producto.rubro}`}>
          {NOMBRE_RUBRO[producto.rubro] ?? producto.rubro}
        </span>
        <h3 className="product-title">{producto.name}</h3>
        <p className="product-meta">
          {producto.origen} · {producto.graduacionOMaduracion}
        </p>
        <p className="product-price">{formatPrice(producto.price)}</p>
        <p className="product-meta">Stock disponible: {producto.stock}</p>

        <div className="product-actions">
          <button
            type="button"
            className="btn btn-primary"
            disabled={sinStock}
            onClick={() => addToCart(producto)}
          >
            {sinStock ? 'Stock máximo' : 'Agregar'}
          </button>
        </div>
      </div>
    </li>
  );
}
