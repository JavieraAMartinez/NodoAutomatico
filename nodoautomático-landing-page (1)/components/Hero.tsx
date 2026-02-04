
import React, { useState } from 'react';
import { getAutomationAdvice } from '../services/geminiService';

const Hero: React.FC = () => {
  const [businessType, setBusinessType] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleAudit = async () => {
    if (!businessType) return;
    setLoading(true);
    setShowModal(true);
    const result = await getAutomationAdvice(businessType);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 md:py-24 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8 relative z-10">
          <div className="space-y-4">
            <span className="inline-flex px-3 py-1 rounded-full bg-accent-50 text-accent text-[11px] font-bold uppercase tracking-widest border border-accent-100">
              Transformación Digital IA
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight text-primary">
              Tu negocio en <span className="text-accent">Piloto Automático</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-[540px] leading-relaxed">
              En <span className="font-bold text-primary">NodoAutomático</span> conectamos tus sistemas con flujos de trabajo inteligentes que liberan el potencial de tu equipo.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="h-14 px-8 bg-primary text-white text-base font-bold rounded-xl hover:bg-primary-900 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Empieza ahora
            </button>
            <button 
              onClick={() => {
                const auditSection = document.getElementById('audit-input');
                auditSection?.scrollIntoView({ behavior: 'smooth' });
                auditSection?.focus();
              }}
              className="h-14 px-8 bg-white border border-slate-200 text-slate-900 text-base font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              Auditoría IA gratuita
              <span className="material-symbols-outlined text-[20px]">bolt</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 shadow-sm overflow-hidden">
                   <img src={`https://picsum.photos/seed/user${i}/100`} alt="user" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-slate-500">
              Impulsando <span className="text-primary font-bold">50+ PyMEs</span> en México.
            </p>
          </div>
          
          <div id="audit-input" className="mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-200 shadow-inner relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:scale-150 transition-transform duration-1000">
               <span className="material-symbols-outlined !text-[80px]">hub</span>
            </div>
            <h3 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-accent text-xl">psychology</span>
              Diagnóstico de Automatización IA
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                placeholder="Ej. Quiero automatizar el seguimiento de mis leads..."
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-accent focus:border-accent transition-all"
              />
              <button 
                onClick={handleAudit}
                disabled={loading || !businessType}
                className="px-6 py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-900 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {loading ? 'Analizando...' : 'Generar Plan'}
                {!loading && <span className="material-symbols-outlined text-[18px]">auto_awesome</span>}
              </button>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-10 bg-accent/5 rounded-full blur-[100px] animate-pulse"></div>
          
          <div className="relative w-full aspect-square flex items-center justify-center">
             <div className="relative z-20 w-80 h-80 md:w-96 md:h-96 animate-float">
                <img 
                   src="https://drive.google.com/uc?export=download&id=1wR8yZJxgdrhCXuZQoU80IZSJqVO_EuU5" 
                   alt="NodoAutomático Logo Central" 
                   className="w-full h-full object-contain drop-shadow-2xl"
                />
             </div>

             <div className="absolute inset-0 z-10">
                <div className="absolute top-1/4 left-0 w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center text-accent animate-bounce-slow" style={{animationDelay: '0.5s'}}>
                   <span className="material-symbols-outlined">api</span>
                </div>
                <div className="absolute bottom-1/4 right-0 w-14 h-14 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center text-primary animate-bounce-slow" style={{animationDelay: '1s'}}>
                   <span className="material-symbols-outlined">hub</span>
                </div>
                <div className="absolute top-10 right-10 w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                   <span className="material-symbols-outlined">bolt</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/20 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 border border-slate-200">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-accent">auto_awesome</span>
                </div>
                <h3 className="text-xl font-bold text-primary">Diagnóstico Estratégico</h3>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto bg-white">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-slate-500 font-medium">Gemini está analizando tu negocio...</p>
                </div>
              ) : (
                <div className="prose prose-slate prose-sm sm:prose-base whitespace-pre-wrap text-slate-700 leading-relaxed font-medium">
                  {advice}
                </div>
              )}
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <p className="text-xs text-slate-400 font-medium">Generado por Gemini 3 Flash para NodoAutomático</p>
              <button 
                onClick={() => setShowModal(false)}
                className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-900 transition-all shadow-lg"
              >
                Cerrar Auditoría
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
