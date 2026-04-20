import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight,X, Fuel, Cable, Droplets, Wrench } from 'lucide-react';

const TurnkeySolutions = () => {
  const [activePane, setActivePane] = useState(null);

  const togglePane = (pane) => {
    setActivePane(activePane === pane ? null : pane);
  };

  const services = [
    {
      id: 'hydrogen',
      icon: <Droplets className="text-blue-500" size={32} />,
      label: 'Advanced Integration for Hydrogen',
      desc: 'Sophisticated complete installation and adherence to local & fire codes.',
      ctaText: 'read details',
      extraDesc: 'Permitting services included. [Hydrogen-specific copy can go here, like details on Image 8].',
    },
    {
      id: 'cng',
      icon: <Fuel className="text-orange-500" size={32} />,
      label: 'Efficient CNG Solutions',
      desc: 'Expert Mechanical Contractor delivering turnkey solutions for CNG.',
      ctaText: 'Discover More',
      extraDesc: '[CNG details can go here].',
    },
    {
      id: 'ev',
      icon: <Cable className="text-green-500" size={32} />,
      label: 'Turnkey EV Station Networks',
      desc: 'Complete turnkey solutions for EV Charging Stations.',
      ctaText: 'Discover More',
      extraDesc: 'Sophisticated complete installation and adherence to local & fire codes. Permitting services included.',
    },
  ];

  return (
    <section className="relative w-full h-[80vh] md:h-screen min-h-[600px] overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#EFF6FF] flex flex-col justify-center">
      
      {/* Header Area */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 mb-12 flex flex-col items-center md:items-start">
        <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          Precision Engineering for <span className="text-green-600">Alternative Fuel</span> Ecosystems
        </h2>
        <p className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium">
          We know alternative fuel systems.
          <span className="text-gray-400 text-[10px] ml-2 align-super"> Genesis Contracting Inc.</span>
        </p>
      </div>

      {/* Main Feature Area: Asymmetric Floating Cards */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 relative h-[50vh] md:h-[60vh]">
        
        {/* Left dominant card (Hydrogen) */}
        <div className="absolute left-0 top-0 w-[48%] h-full group z-20">
          <div className="relative w-full h-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl transition-all hover:scale-[1.02]">
            <img src="/path_to_hydrogen_image.jpg" alt="Hydrogen Tank System" className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-[7000ms] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/60 to-transparent" />
            <div className="absolute inset-0 bg-white/5 backdrop-blur-md p-10 flex flex-col justify-end">
              <span className="text-xs font-bold tracking-widest text-[#f26522] uppercase mb-4">Genesis Contracting Services</span>
              <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4 tracking-tight">Advanced Integration for Hydrogen</h3>
              <p className="text-sm md:text-base text-gray-300 mb-6 leading-relaxed max-w-lg">Sophisticated complete installation and adherence to local & fire codes. Permitting services included.</p>
              <button 
                onClick={() => togglePane('hydrogen')}
                className="group relative flex items-center gap-2 bg-[#55d484] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-md transition-all hover:-translate-y-0.5 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10">read details</span>
                <ArrowRight size={18} className="relative z-10 text-green-300 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-[#d9551a] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Right offset smaller cards (CNG, EV) */}
        <div className="absolute right-0 top-[10%] w-[48%] h-[80%] z-10 flex flex-col gap-6">
          {/* Card 1: CNG */}
          <div className="flex-1 bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-6 shadow-xl flex gap-6 hover:shadow-2xl transition-shadow">
            <div className="shrink-0 p-3 bg-white/80 rounded-2xl shadow-inner border border-white">
              {services[1].icon}
            </div>
            <div className="flex flex-col flex-1">
              <h4 className="text-xl font-bold text-slate-800 tracking-tight leading-snug">{services[1].label}</h4>
              <p className="text-xs text-slate-500 mb-3">{services[1].desc}</p>
              <a href="#" className="flex items-center gap-1.5 text-xs font-semibold text-green-600 hover:text-green-700 transition-colors pt-2 border-t border-gray-100">
                <Fuel size={14} /> CNG Systems Solutions
              </a>
            </div>
          </div>

          {/* Card 2: EV */}
          <div className="flex-1 bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-6 shadow-xl flex gap-6 hover:shadow-2xl transition-shadow relative overflow-hidden">
            <div className="shrink-0 p-3 bg-white/80 rounded-2xl shadow-inner border border-white">
              {services[2].icon}
            </div>
            <div className="flex flex-col flex-1">
              <h4 className="text-xl font-bold text-slate-800 tracking-tight leading-snug">{services[2].label}</h4>
              <p className="text-xs text-slate-500 mb-3">{services[2].desc}</p>
              <a href="#" className="flex items-center gap-1.5 text-xs font-semibold text-green-600 hover:text-green-700 transition-colors pt-2 border-t border-gray-100">
                <Cable size={14} /> Turnkey EV Charging Networks
              </a>
            </div>
            <button 
              onClick={() => togglePane('ev')}
              className="absolute top-4 right-4 p-2 bg-white/50 border border-white rounded-full text-green-600 hover:bg-green-50 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Navigation Arrows (minimalist) */}
        <div className="absolute inset-y-0 left-0 w-full flex items-center justify-between px-2 z-0">
          <button className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-slate-700 hover:shadow-lg transition-all">
            <ChevronLeft size={28} />
          </button>
          <button className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-slate-700 hover:shadow-lg transition-all">
            <ChevronRight size={28} />
          </button>
        </div>

      </div>

      {/* Sliding Detail Panes (Overlay) */}
      {[ 'hydrogen', 'ev' ].map(serviceId => (
        <div 
          key={serviceId}
          className={`fixed inset-y-0 right-0 w-[400px] z-50 bg-white/95 backdrop-blur-xl shadow-2xl transition-all duration-500 ease-out border-l border-gray-100 p-12 flex flex-col justify-center ${
            activePane === serviceId ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button 
            onClick={() => setActivePane(null)}
            className="absolute top-6 right-6 p-2 bg-white rounded-full text-slate-400 hover:text-green-600 hover:bg-green-50"
          >
            <X size={18} />
          </button>
          
          <h5 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight leading-snug">
            {services.find(s => s.id === serviceId).label}
          </h5>
          <p className="text-slate-600 leading-relaxed font-medium mb-12">
            {services.find(s => s.id === serviceId).extraDesc}
          </p>
          
          <button className="flex items-center gap-2.5 bg-[#55d484] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-green-600/20 active:scale-95 transition-transform">
            Explore Further
            <ArrowRight size={20} />
          </button>
        </div>
      ))}

      {/* Sub-Feature Footer (Refined Wrench from Image 8) */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-gray-100/50 flex flex-col md:flex-row gap-6 md:gap-12 text-slate-500 font-medium">
        <div className="flex items-center gap-3">
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
            <Wrench className="text-[#d9551a]" size={20} />
          </div>
          <div>
            <h6 className="text-sm font-bold tracking-[0.2em] uppercase text-[#d9551a]">Complete System</h6>
            <p className="text-xs">Lifecycle Support</p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default TurnkeySolutions;


let servicesData = [
  {
    question: "What is the bid process for infrastructure projects?",
    answer: ""
 },
  {
    question: "What common challenges arise during infrastructure construction bids?",
    answer: "Incomplete or ambiguous project specifications, unrealistic construction schedules, unmanaged scope creep, and unexpected permitting delays."
  },
  {
    question: "Does your crew follow an extensive safety protocol when working on site?",
    answer: "Yes, absolutely. The safety of our crews and customers is our top priority. We strictly follow all OSHA guidelines, industry best practices, and hold regular safety meetings to maintain a zero-incident environment on every project site."
  },
  {
    question: "What are the key factors for selecting a contractor for alternate fueling projects?",
    answer: "Demonstrable industry experience, impeccable safety record, advanced technical capability, competitive cost structures, and consistent schedule compliance."
  },
  {
    question: "What common challenges arise during infrastructure construction bids?",
    answer: "Incomplete or ambiguous project specifications, unrealistic construction schedules, unmanaged scope creep, and unexpected permitting delays."
  }
]