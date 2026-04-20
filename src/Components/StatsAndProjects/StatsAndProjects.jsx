import React from 'react';
import { Clock, CheckCircle2, Factory, ShieldCheck } from 'lucide-react';
import StatCard from './StatCard'; // Import the child component

const statsData = [
  {
    id: 1,
    endValue: 25,
    label: 'Service Years',
    icon: Clock,
  },
  {
    id: 2,
    endValue: 134,
    label: 'Projects Completed',
    icon: CheckCircle2,
  },
  {
    id: 3,
    endValue: 12,
    label: 'Industries Served',
    icon: Factory,
  },
  {
    id: 4,
    endValue: 97000,
    prefix: '$',
    label: 'Safety Investment',
    icon: ShieldCheck,
  }
];

const StatsAndProjects = () => {
  return (
    <section className="py-2 md:py-2 bg-white font-sans">
      <div className="max-w-[1400px] mx-auto px-0 md:px-12">
        
        {/* =========================================
            THE STATS BANNER
        ========================================= */}

         {/* =========================================
            THE NEXT SECTION HEADER ("Our recent projects")
        ========================================= */}
        <div className="text-center mb-8">
          <h2 className="text-sm font-bold tracking-[0.2em] text-[#55d484] uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Portfolio
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Our recent projects
          </h3>
        </div>
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-gradient-to-br from-[#1b8a44] to-[#0f5c2c]">
            
          
          {/* Subtle Background Pattern/Glow */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          

          {/* Grid Layout for Stats */}
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 divide-x-0 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {statsData.map((stat) => (
              <StatCard
                key={stat.id}
                icon={stat.icon}
                endValue={stat.endValue}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
          
        </div>

       

      </div>
    </section>
  );
};

export default StatsAndProjects;