
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://drive.google.com/uc?export=download&id=1wR8yZJxgdrhCXuZQoU80IZSJqVO_EuU5" 
                alt="NodoAutomático Footer Logo" 
                className="w-10 h-10 object-contain"
              />
              <h2 className="text-lg font-extrabold text-primary">Nodo<span className="text-accent">Automático</span></h2>
            </div>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Llevando la automatización inteligente a las PyMEs mexicanas para un futuro más productivo.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase tracking-widest text-primary">Agencia</h4>
            <ul className="space-y-2 text-sm text-slate-500 font-medium">
              <li><a href="#servicios" className="hover:text-accent transition-colors">Servicios</a></li>
              <li><a href="#proceso" className="hover:text-accent transition-colors">Nuestro Método</a></li>
              <li><a href="#casos" className="hover:text-accent transition-colors">Casos de Éxito</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase tracking-widest text-primary">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-500 font-medium">
              <li><a href="#" className="hover:text-accent transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Términos</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-primary">Conecta</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-accent/10 hover:text-accent transition-all">
                <span className="material-symbols-outlined text-[20px]">share</span>
              </a>
              <a href="mailto:contacto@nodoautomatico.com" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-accent/10 hover:text-accent transition-all">
                <span className="material-symbols-outlined text-[20px]">mail</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-bold text-slate-400">
            © 2024 NodoAutomático. Impulsado por Inteligencia Artificial.
          </p>
          <div className="flex items-center gap-6">
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Mexico City</span>
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Monterrey</span>
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Guadalajara</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
