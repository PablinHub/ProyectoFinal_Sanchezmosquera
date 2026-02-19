import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Completa los datos");
      return;
    }

    // Simulación de orden
    const fakeOrderId = "ORD-" + Math.floor(Math.random() * 100000);
    setOrderId(fakeOrderId);
    clearCart();
  };

  if (orderId) {
    return (
      <section className="container py-4">
        <h2 className="text-white">¡Compra realizada!</h2>
        <p className="text-secondary">
          Tu número de orden es:
        </p>
        <h4 className="text-warning">{orderId}</h4>
      </section>
    );
  }

  return (
    <section className="container py-4">
      <h2 className="text-white mb-3">Checkout</h2>

      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          className="form-control"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control"
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Teléfono"
          className="form-control"
          onChange={handleChange}
        />

        <h5 className="text-white">
          Total: ${totalPrice}
        </h5>

        <button className="btn btn-warning">
          Confirmar compra
        </button>
      </form>
    </section>
  );
};

export default Checkout;
