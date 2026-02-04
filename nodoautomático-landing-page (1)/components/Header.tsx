
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-14 h-14 flex items-center justify-center">
            <img 
              src="https://drive.google.com/uc?export=download&id=1wR8yZJxgdrhCXuZQoU80IZSJqVO_EuU5" 
              alt="NodoAutomático Logo" 
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-extrabold tracking-tight text-[#1a3a5f] leading-none">
              Nodo<span className="text-accent">Automático</span>
            </h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Scale with Intelligence</span>
          </div>
        </a>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#servicios" className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">Servicios</a>
          <a href="#proceso" className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">Proceso</a>
          <a href="#casos" className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">Casos de Éxito</a>
          <a href="#contacto" className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">Contacto</a>
          <button 
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="h-11 px-6 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary-900 transition-all shadow-sm flex items-center gap-2"
          >
            Consultoría gratuita
            <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
