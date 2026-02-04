
import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24">
      <div className="bg-primary rounded-[48px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10 select-none pointer-events-none">
          <span className="material-symbols-outlined !text-[320px]">auto_mode</span>
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">¿Listo para escalar tu negocio?</h2>
          <p className="text-primary-100 text-lg md:text-xl mb-12 opacity-90 font-medium">
            Únete a las empresas que ya están operando en piloto automático. <br className="hidden md:block"/>Agenda tu llamada estratégica hoy mismo.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="h-16 px-10 bg-white text-primary text-base font-extrabold rounded-2xl hover:bg-slate-50 transition-all shadow-xl hover:-translate-y-1">
              Agenda Consultoría Gratis
            </button>
            <button className="h-16 px-10 bg-white/10 border border-white/20 text-white text-base font-extrabold rounded-2xl hover:bg-white/20 transition-all backdrop-blur-md">
              Hablar con un experto
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
