
import React from 'react';
import { ServiceCardProps } from '../types';

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => (
  <div className="group p-10 bg-white rounded-[40px] border border-slate-100 hover:border-accent/30 hover:shadow-[0_20px_60px_rgba(77,194,212,0.15)] transition-all duration-500">
    <div className="w-16 h-16 bg-accent/5 text-accent rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500">
      <span className="material-symbols-outlined text-[32px]">{icon}</span>
    </div>
    <h4 className="text-2xl font-bold mb-4 text-primary">{title}</h4>
    <p className="text-slate-500 mb-8 leading-relaxed text-base font-medium">
      {description}
    </p>
    <a href="#contacto" className="inline-flex items-center gap-2 text-accent font-bold text-sm group-hover:gap-4 transition-all">
      Consultar solución <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
    </a>
  </div>
);

const Services: React.FC = () => {
  const data: ServiceCardProps[] = [
    {
      title: "Agentes de WhatsApp IA",
      description: "Chatbots de última generación que no solo responden, sino que cierran ventas y agendan citas 24/7.",
      icon: "smart_toy"
    },
    {
      title: "Ecosistema CRM & Leads",
      description: "Conecta tus anuncios con tu CRM automáticamente. Cero pérdida de prospectos, máxima eficiencia.",
      icon: "hub"
    },
    {
      title: "Automatización de Backend",
      description: "Zapier, Make e integraciones a medida para que tus sistemas hablen el mismo idioma sin intervención humana.",
      icon: "settings_input_component"
    }
  ];

  return (
    <section id="servicios" className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 md:py-32">
      <div className="flex flex-col gap-4 mb-16 text-center md:text-left">
        <h2 className="text-accent text-xs font-black uppercase tracking-[0.3em]">Nuestras Capacidades</h2>
        <h3 className="text-4xl md:text-6xl font-black tracking-tight text-primary">Inteligencia que trabaja por ti</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item, idx) => (
          <ServiceCard key={idx} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Services;
