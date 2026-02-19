import { createContext, useMemo, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); 


  const addItem = (item, qty) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      if (exists) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + qty } : p
        );
      }
      return [...prev, { ...item, qty }];
    });
  };

  const removeItem = (id) => setCart((prev) => prev.filter((p) => p.id !== id));
  const clearCart = () => setCart([]);

  const totalUnits = useMemo(
    () => cart.reduce((acc, p) => acc + p.qty, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((acc, p) => acc + p.qty * p.price, 0),
    [cart]
  );

  const value = useMemo(
    () => ({ cart, addItem, removeItem, clearCart, totalUnits, totalPrice }),
    [cart, totalUnits, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
