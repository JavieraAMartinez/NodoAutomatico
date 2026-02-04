
import React from 'react';
import { StatItemProps } from '../types';

const StatItem: React.FC<StatItemProps> = ({ label, value, isSuccess }) => (
  <div className="flex flex-col items-center lg:items-start lg:px-12 py-8 lg:py-0">
    <p className="text-slate-500 text-sm font-semibold mb-1 uppercase tracking-wider">{label}</p>
    <div className="flex items-center gap-3">
      <p className={`text-5xl font-black tracking-tight ${isSuccess ? 'text-success' : 'text-primary'}`}>
        {value}
      </p>
      {isSuccess && <span className="material-symbols-outlined text-success text-3xl font-bold">trending_up</span>}
    </div>
  </div>
);

const Stats: React.FC = () => {
  return (
    <section className="bg-white border-y border-slate-100 py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <StatItem label="Empresas confían" value="50+" />
          <StatItem label="Horas ahorradas" value="10k+" />
          <StatItem label="Productividad" value="30%" isSuccess={true} />
        </div>
      </div>
    </section>
  );
};

export default Stats;
