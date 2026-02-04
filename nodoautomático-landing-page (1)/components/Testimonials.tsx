
import React from 'react';
import { TestimonialCardProps } from '../types';

// Refactored to use React.FC and the defined interface for better maintainability
const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, role, image }) => (
  <div className="bg-white p-10 rounded-[32px] border border-slate-100 relative shadow-sm">
    <div className="absolute top-10 right-10 opacity-10">
      <span className="material-symbols-outlined !text-[60px]">format_quote</span>
    </div>
    <p className="text-lg font-medium text-slate-600 mb-8 italic leading-relaxed">
      "{quote}"
    </p>
    <div className="flex items-center gap-4">
      <img src={image} alt={author} className="w-12 h-12 rounded-full object-cover" />
      <div>
        <h5 className="font-bold text-slate-900">{author}</h5>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section className="bg-slate-50 py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-slate-900 mb-6">Lo que dicen nuestros socios</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <TestimonialCard 
            quote="NodoAutomático transformó nuestra atención al cliente. Ahora cerramos ventas incluso mientras dormimos gracias a su flujo de WhatsApp."
            author="Roberto Mendoza"
            role="CEO de Muebles Mty"
            image="https://i.pravatar.cc/150?u=roberto"
          />
          <TestimonialCard 
            quote="La implementación fue limpia y rápida. En solo dos semanas nuestro CRM ya estaba alimentándose solo. Una inversión que se paga sola."
            author="Ana Lucía Silva"
            role="Directora de Marketing en TechLogix"
            image="https://i.pravatar.cc/150?u=ana"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
