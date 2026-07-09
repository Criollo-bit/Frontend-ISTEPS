import React from 'react';

export const Footer = ({ onSecretTrigger }) => (
  // Agregamos un borde superior con el color primario del tema
  <footer className="text-white py-10 mt-auto border-t-8 border-[var(--color-primary)]" style={{ backgroundColor: '#2d3748' }}>
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
      <div>
        {/* Usamos var(--color-secondary) en lugar de text-teal-400 para que responda al tema */}
        <h3 className="font-bold text-lg mb-4 text-[var(--color-secondary)]">ISTEPS</h3>
        <p className="text-sm opacity-80 leading-relaxed">
          Instituto Superior Tecnológico de la Economía Social, Popular y Solidaria.
          <br/>Formando profesionales para el futuro.
        </p>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-4 text-[var(--color-secondary)]">Enlaces</h3>
        <ul className="text-sm space-y-2 opacity-80">
          <li className="hover:text-[var(--color-secondary)] cursor-pointer transition-colors">Transparencia</li>
          <li className="hover:text-[var(--color-secondary)] cursor-pointer transition-colors">Rendición de Cuentas</li>
          <li className="hover:text-[var(--color-secondary)] cursor-pointer transition-colors">Biblioteca Virtual</li>
        </ul>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-4 text-[var(--color-secondary)]">Contacto</h3>
        <p className="text-sm opacity-80 mb-4">info@isteps.edu.ec</p>
      </div>
    </div>

    {/* SECCIÓN AGREGADA: Copyright con el Gatillo Secreto */}
    <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-700 text-center text-xs opacity-50">
       <p 
         onDoubleClick={onSecretTrigger} 
         className="cursor-default select-none hover:text-white transition-colors"
         title="Doble click para admin"
       >
         &copy; 2025 ISTEPS. Todos los derechos reservados.
       </p>
    </div>
  </footer>
);