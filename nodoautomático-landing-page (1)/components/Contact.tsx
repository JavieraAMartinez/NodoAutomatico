
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-[#0e131b]">¿Hablamos de tu próximo gran paso?</h2>
            <p className="text-lg text-slate-500 font-medium">
              Completa el formulario y un especialista en automatización se pondrá en contacto contigo en menos de 24 horas.
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400">Teléfono</p>
                <p className="font-bold text-slate-900">+52 81 2345 6789</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400">Email</p>
                <p className="font-bold text-slate-900">contacto@nodoautomatico.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-xl">
          {submitted ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined !text-4xl font-black">check</span>
              </div>
              <h4 className="text-2xl font-bold">¡Mensaje enviado!</h4>
              <p className="text-slate-500 font-medium">Gracias por tu interés. En breve nos pondremos en contacto.</p>
              <button onClick={() => setSubmitted(false)} className="text-primary font-bold hover:underline">Enviar otro mensaje</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Nombre completo</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary transition-all" placeholder="Juan Pérez" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Correo corporativo</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary transition-all" placeholder="juan@empresa.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Tu industria</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary transition-all">
                  <option>Servicios</option>
                  <option>E-commerce</option>
                  <option>Real Estate</option>
                  <option>Manufactura</option>
                  <option>Otro</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">¿Qué proceso quieres mejorar?</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary transition-all" placeholder="Cuéntanos brevemente tus necesidades..."></textarea>
              </div>
              <button type="submit" className="w-full h-14 bg-primary text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-lg">
                Enviar Solicitud
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
