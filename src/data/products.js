const products = [
  {
    id: "1",
    title: "Aula VR - Educación",
    category: "educacion",
    description: "Entorno VR para clases y aprendizaje.",
    price: 150,
    stock: 8,
    image: "https://via.placeholder.com/600x350?text=Aula+VR",
  },
  {
    id: "2",
    title: "Sala de Reuniones VR",
    category: "empresas",
    description: "Reuniones inmersivas para equipos.",
    price: 220,
    stock: 8,
    image: "https://via.placeholder.com/600x350?text=Reuniones+VR",
  },
  {
    id: "3",
    title: "Evento VR - Auditorio",
    category: "eventos",
    description: "Auditorio VR para conferencias y eventos.",
    price: 300,
    stock: 8,
    image: "https://via.placeholder.com/600x350?text=Auditorio+VR",
  },
  
];

export const getProducts = (categoryId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!categoryId) resolve(products);
      else resolve(products.filter((p) => p.category === categoryId));
    }, 700); // retardo breve
  });
};

export const getProductById = (itemId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((p) => p.id === itemId));
    }, 700);
  });
};
