import React from 'react';
import Header from './components/Header';
import SeccionProductos  from './components/ProductCard';
import Footer from './components/Footer';
import { ProductAccess } from "./components/AccessCard";

import './App.css';

const App = () => {
  const productosRef = React.useRef(null);

  const handleScrollToProductos = () => {
    productosRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const promociones = [
    {
      titulo: "Descuento del 20% en toda la tienda",
      imagen: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1470&q=80"
    },
    {
      titulo: "2x1 en artículos seleccionados",
      imagen: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1470&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      <Header />

      {/* Hero con fondo e intro */}
      <section
        className="wallpaper relative w-full h-[50vh] bg-cover bg-center"
        style={{ backgroundImage: "url('wallpaper.png')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">Bienvenido a Nexus</h2>
          <p className="text-lg md:text-xl text-gray-200 max-w-xl mb-6 drop-shadow-sm">
            Descubre productos que combinan estilo, innovación y calidad. Vive la experiencia de comprar en línea como nunca antes.
          </p>
          <button
            onClick={handleScrollToProductos}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow transition duration-300"
          >
            Ver productos
          </button>
        </div>
      </section>
     <div className="mt-4 md:mt-[-3rem] relative z-20 px-4">

        <ProductAccess />
      </div>
 {/* Promociones */}
      <section className="mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-5 px-10 my-10">

        {promociones.map((promo, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row bg-gradient-to-br from-sky-500 via-sky-400 to-violet-500 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            style={{ maxHeight:'none'}} // Permitir que la tarjeta se ajuste a su contenido
          >
            {/* Imagen sin altura fija para que ocupe toda la altura */}
            <div className="w-full md:w-1/2">
              <img
                src={promo.imagen}
                alt={promo.titulo}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Contenido */}
            <div className="w-full md:w-1/2 p-4 md:p-3 flex flex-col justify-between">
              <div>
                <p className="uppercase text-white/80 tracking-wide text-sm mb-1">Promoción exclusiva</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{promo.titulo}</h3>
                <p className="text-white/90 text-sm md:text-base mb-6">
                  Disfruta de nuestras ofertas únicas en productos seleccionados. ¡No dejes pasar esta oportunidad!
                </p>
              </div>
              <div className="mt-auto"> {/* Asegura que el botón esté al final */}
                <button className="bg-white text-black font-semibold px-5 py-2 rounded-lg hover:bg-gray-100 transition duration-300 w-fit flex items-center gap-2 group">
                  <span>Ver más</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-4 w-4 transition-transform duration-200 ease-in-out group-hover:translate-x-1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
      <main ref={productosRef} className="max-w-[90rem] mx-auto p-16 mt-10">
        {Array(4).fill().map((_, i) => (
      <SeccionProductos key={i} />
    ))}
      </main>

      <Footer />
    </div>
  );
};

export default App;
