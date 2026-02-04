
import React from 'react';
import { ProcessStepProps } from '../types';

const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description, isLast }) => (
  <div className={`flex flex-col items-center text-center relative ${!isLast ? 'step-line' : ''}`}>
    <div className="w-20 h-20 bg-white border-4 border-[#f8f9fb] rounded-full flex items-center justify-center text-2xl font-black text-primary shadow-xl mb-8 z-10">
      {number}
    </div>
    <h5 className="text-xl font-bold mb-3 text-slate-900">{title}</h5>
    <p className="text-sm font-medium text-slate-400 max-w-[200px] leading-relaxed">
      {description}
    </p>
  </div>
);

const Process: React.FC = () => {
  const steps = [
    { title: "Consultoría", description: "Analizamos tus cuellos de botella y procesos actuales." },
    { title: "Propuesta", description: "Diseñamos una arquitectura de automatización a medida." },
    { title: "Implementación", description: "Configuramos las herramientas y capacitamos a tu equipo." },
    { title: "Soporte", description: "Optimizamos continuamente para maximizar tu ROI." }
  ];

  return (
    <section id="proceso" className="bg-[#f8f9fb] py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-6">Nuestro Proceso</h2>
          <p className="text-lg font-medium text-slate-500 leading-relaxed">
            Implementamos tecnología de forma estratégica en cuatro pasos sencillos para tu equipo.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
          {steps.map((step, idx) => (
            <ProcessStep 
              key={idx} 
              number={idx + 1} 
              title={step.title} 
              description={step.description} 
              isLast={idx === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
