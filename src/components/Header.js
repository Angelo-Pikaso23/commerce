import React from 'react';
import { FiUser, FiSearch, FiShoppingCart } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-md py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 gap-4">
        
        {/* Logo */}
        <h1 className="text-3xl font-bold tracking-wide">Nexus</h1>

        {/* Buscador */}
        <div className="flex items-center w-full md:w-1/2">
          <input
            type="text"
            placeholder="Buscar productos..."
            className="w-full px-4 py-2 rounded-l-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-md">
            <FiSearch size={20} />
          </button>
        </div>

        {/* Navegación + Iconos */}
        <div className="flex items-center gap-6">
          <nav>
            <ul className="flex space-x-6 text-lg font-medium">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Inicio</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Servicios</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contacto</a></li>
            </ul>
          </nav>
          {/* Iconos: Perfil y Carrito */}
          <div className="flex items-center space-x-4">
            <button aria-label="Carrito de compras" className="relative hover:text-blue-400 transition-colors">
              <FiShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-red-600 text-xs px-1 rounded-full">3</span>
            </button>
            <button aria-label="Perfil de usuario" className="hover:text-blue-400 transition-colors">
              <FiUser size={22} />
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
