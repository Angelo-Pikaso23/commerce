import React, { useState } from "react";

// Componente de tarjeta individual
const ProductCard = ({ producto }) => {
  const [isFavorito, setIsFavorito] = useState(false);

  const toggleFavorito = () => {
    setIsFavorito(!isFavorito);
  };

  return (
    <div className="bg-white/5 border border-gray-700 rounded-3xl p-5 text-center shadow-md hover:shadow-2xl transition-all duration-300 w-80 relative pb-24 overflow-hidden">
      
      {/* Imagen */}
      <div className="w-full h-52 bg-purple-900 rounded-xl overflow-hidden mb-4 relative z-0">
        <img
          src={producto.imagen}
          alt={producto.titulo}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Botón de Corazón */}
      <div
        onClick={toggleFavorito}
        className={`absolute top-5 right-5 z-30 p-2 rounded-full shadow-md transition duration-300 hover:scale-110 cursor-pointer
        ${isFavorito ? "bg-pink-600/80 text-white" : "bg-white/10 backdrop-blur-md text-rose-500 hover:text-rose-400"}`}
      >
        {isFavorito ? (
          // Ícono lleno
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 
                     4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 
                     14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 
                     6.86-8.55 11.54L12 21.35z" />
          </svg>
        ) : (
          // Ícono contorno
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5 
              4.5 0 1 1 6.364 6.364L12 21.364 4.318 12.682a4.5 
              4.5 0 0 1 0-6.364z"
            />
          </svg>
        )}
      </div>

      {/* Título y precio */}
      <div className="mb-2 z-10">
        <h2 className="text-xl font-semibold text-white">{producto.titulo}</h2>
        <p className="text-blue-400 font-semibold mt-1">{producto.precio}</p>
      </div>

      {/* Descripción */}
      <p className="text-gray-300 text-sm mb-4">{producto.descripcion}</p>

      {/* Botones inferiores */}
      <div className="absolute bottom-5 left-5 right-5 flex justify-between items-center z-10">
        <button className="bg-white text-black font-semibold px-5 py-2 rounded-lg hover:bg-gray-100 transition duration-300 w-fit flex items-center gap-2 group">
          <span>Ver más</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            className="h-4 w-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
            />
          </svg>
        </button>

        {/* Icono carrito */}
        <div className="bg-white/10 p-2 rounded-full hover:scale-110 transition-transform cursor-pointer">
          <svg
            viewBox="0 0 576 512"
            width="20"
            height="20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 24C0 10.7 10.7 0 24 0H69.5c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3H170.7l5.4 
              28.5c2.2 11.3 12.1 19.5 23.6 19.5H488c13.3 0 24 
              10.7 24 24s-10.7 24-24 24H199.7c-34.6 0-64.3-24.6-70.7-58.5L77.4 
              54.5c-.7-3.8-4-6.5-7.9-6.5H24C10.7 48 0 37.3 0 24zM128 
              464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 
              0 1 1 0 96 48 48 0 1 1 0-96z"
              fill="#00bfa5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};


// Lista de productos
const productos = [
  {
    titulo: "Auriculares Bluetooth",
    imagen:
      "https://images.unsplash.com/photo-1629367494173-c78a56567877?auto=format&fit=crop&w=927&q=80",
    descripcion: "Sonido envolvente y batería de larga duración.",
    precio: "$59.99",
  },
  {
    titulo: "Smartwatch Fit",
    imagen:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    descripcion: "Rastrea tu salud y tus pasos al instante.",
    precio: "$89.99",
  },
  {
    titulo: "Mouse Gamer RGB",
    imagen: "compras.png",
    descripcion: "Iluminación RGB y precisión extrema.",
    precio: "$34.50",
  },
  {
    titulo: "Teclado Mecánico Pro",
    imagen: "compras.png",
    descripcion: "Switches azules y diseño ergonómico.",
    precio: "$74.95",
  },
];

// Sección que contiene todas las tarjetas
const SeccionProductos = () => {
  return (
    <section className="py-16 px-6 from-sky-900 via-sky-800 to-sky-700">
      <h2 className="text-4xl font-bold text-white text-center mb-12">
        Nuestros Productos
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 justify-items-center">
        {productos.map((producto, i) => (
          <ProductCard key={i} producto={producto} />
        ))}
      </div>
    </section>
  );
};

export default SeccionProductos;
