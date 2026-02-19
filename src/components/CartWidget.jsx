import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartWidget = () => {
  const { totalUnits } = useContext(CartContext);

  return (
    <div className="d-flex align-items-center text-white">
      <span className="fs-4 me-2">🛒</span>
      <span className="badge rounded-pill bg-warning text-dark">{totalUnits}</span>
    </div>
  );
};

export default CartWidget;
