import { db } from "../firebase/firebaseConfig";
import { collection, getDocs, getDoc, doc, query, where } from "firebase/firestore";

export const getProductsFS = async (categoryId) => {
  const colRef = collection(db, "products");

  const q = categoryId
    ? query(colRef, where("category", "==", categoryId))
    : colRef;

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
};

export const getProductByIdFS = async (id) => {
  const docRef = doc(db, "products", id);
  const snap = await getDoc(docRef);

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
};
