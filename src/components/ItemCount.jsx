import { useState } from "react";

const ItemCount = ({ stock, onAdd }) => {
  const [count, setCount] = useState(1);

  const dec = () => setCount((c) => Math.max(1, c - 1));
  const inc = () => setCount((c) => Math.min(stock, c + 1));

  if (stock === 0) return <p className="text-warning">Producto sin stock</p>;

  return (
    <div className="d-flex gap-2 align-items-center">
      <button className="btn btn-outline-light" onClick={dec}>-</button>
      <span className="text-white fw-bold">{count}</span>
      <button className="btn btn-outline-light" onClick={inc}>+</button>

      <button className="btn btn-warning ms-2" onClick={() => onAdd(count)}>
        Agregar
      </button>
    </div>
  );
};

export default ItemCount;
