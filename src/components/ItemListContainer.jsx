import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../components/ItemList";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

const ItemListContainer = () => {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const colRef = collection(db, "products");

        const q = categoryId
          ? query(colRef, where("category", "==", categoryId))
          : colRef;

        const snap = await getDocs(q);

        const list = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setItems(list);
      } catch (err) {
        console.log("Error Firestore:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  return (
    <section className="container py-4">
      <h1 className="text-white mb-3">
        {categoryId ? `Categoría: ${categoryId}` : "Todos los entornos"}
      </h1>

      {loading ? (
        <p className="text-secondary">Cargando...</p>
      ) : (
        <ItemList items={items} />
      )}
    </section>
  );
};

export default ItemListContainer;
