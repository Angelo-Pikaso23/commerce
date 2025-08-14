import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10 border-t border-gray-700">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
        <p className="text-sm mb-4 md:mb-0">&copy; 2025 Nexus. Todos los derechos reservados.</p>
        <nav aria-label="Footer navigation">
          <ul className="flex space-x-6 text-sm">
            <li><a href="#" className="hover:text-gray-400 transition-colors">Aviso de privacidad</a></li>
            <li><a href="#" className="hover:text-gray-400 transition-colors">Términos y condiciones</a></li>
            <li><a href="#" className="hover:text-gray-400 transition-colors">Contacto</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
