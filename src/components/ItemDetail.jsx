import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount";
import { CartContext } from "../context/CartContext";

const ItemDetail = ({ item }) => {
  const { addItem } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const handleAdd = (qty) => {
    addItem(
      { id: item.id, tittle: item.tittle, price: item.price },
      qty
    );
    setAdded(true);
  };

  return (
    <div className="card bg-dark text-white">
      <div className="card-body">
        <h2>{item.tittle}</h2>
        <p className="text-secondary">{item.description}</p>
        <p className="fw-bold">${item.price}</p>

        {!added ? (
          <ItemCount stock={item.stock ?? 0} onAdd={handleAdd} />
        ) : (
          <div className="d-flex gap-2">
            <Link className="btn btn-warning" to="/cart">Ir al carrito</Link>
            <Link className="btn btn-outline-light" to="/entornos">Seguir comprando</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;
