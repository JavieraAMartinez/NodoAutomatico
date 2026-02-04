
import React from 'react';
import { CaseCardProps } from '../types';

// Using React.FC to properly handle standard React props like 'key' and provide type safety
const CaseCard: React.FC<CaseCardProps> = ({ title, category, result, image }) => (
  <div className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-500">
    <div className="aspect-video overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
    </div>
    <div className="p-8">
      <span className="text-xs font-bold text-primary uppercase tracking-widest">{category}</span>
      <h4 className="text-2xl font-bold text-slate-900 mt-2 mb-4 leading-tight">{title}</h4>
      <div className="flex items-center gap-3 py-4 border-t border-slate-50">
        <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center text-success">
          <span className="material-symbols-outlined text-xl font-bold">trending_up</span>
        </div>
        <p className="text-sm font-bold text-slate-600">{result}</p>
      </div>
    </div>
  </div>
);

const Cases: React.FC = () => {
  const cases: CaseCardProps[] = [
    {
      title: "Inmobiliaria Global: De 48h a 5min en respuesta",
      category: "Real Estate",
      result: "Cierre de ventas aumentó 35%",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "E-commerce de Ropa: Logística Automatizada",
      category: "Retail",
      result: "Ahorro de $12k MXN mensuales en errores",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Clínica Dental: Agenda 100% Autónoma",
      category: "Health",
      result: "0 ausencias gracias a recordatorios",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="casos" className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 md:py-32">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-xl">
          <h2 className="text-primary text-xs font-black uppercase tracking-[0.2em] mb-4">Casos de Éxito</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tight text-[#0e131b]">Resultados medibles para negocios reales</h3>
        </div>
        <button className="px-8 py-4 bg-slate-50 text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-all border border-slate-200">
          Ver todos los casos
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cases.map((c, i) => (
          <CaseCard key={i} {...c} />
        ))}
      </div>
    </section>
  );
};

export default Cases;
