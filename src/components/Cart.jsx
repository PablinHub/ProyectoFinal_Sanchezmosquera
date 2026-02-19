import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeItem, clearCart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <section className="container py-4">
        <h2 className="text-white">Carrito</h2>
        <p className="text-secondary">Carrito vacío</p>
        <Link className="btn btn-warning" to="/entornos">Ir al catálogo</Link>
      </section>
    );
  }

  return (
    <section className="container py-4">
      <h2 className="text-white mb-3">Carrito</h2>

      <div className="d-flex flex-column gap-3">
        {cart.map((p) => (
          <div key={p.id} className="card bg-dark text-white">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-1">{p.tittle}</h5>
                <small className="text-secondary">
                  {p.qty} x ${p.price} = ${p.qty * p.price}
                </small>
              </div>
              <button className="btn btn-outline-warning" onClick={() => removeItem(p.id)}>
                Quitar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 d-flex justify-content-between align-items-center">
        <h4 className="text-white m-0">Total: ${totalPrice}</h4>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-light" onClick={clearCart}>Vaciar</button>
          <Link className="btn btn-warning" to="/checkout">Finalizar Compra</Link>
        </div>
      </div>
    </section>
  );
};

export default Cart;
