import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductByIdFS } from "../services/productsFirestore";
import ItemDetail from "../components/ItemDetail";

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true);
        const res = await getProductByIdFS(itemId);
        setItem(res);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [itemId]);

  if (loading) return <p className="text-secondary container py-4">Cargando...</p>;
  if (!item) return <p className="text-warning container py-4">Producto no encontrado</p>;

  return (
    <section className="container py-4">
      <ItemDetail item={item} />
    </section>
  );
};

export default ItemDetailContainer;
