import React from 'react';
import { HardHat, Wrench, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import CertificationsTicker from './CertificationsTicker'; // Make sure to import the new component

// Replace with your actual image
import workerImg from '../../assets/images/h6.jpg'; 

const servicesList = [
  {
    id: '01',
    title: 'Installation',
    description: 'From concrete foundation to final commissioning, we deliver top-quality infrastructure installations with expertise and efficiency.',
    icon: <HardHat size={28} />,
  },
  {
    id: '02',
    title: 'Maintenance',
    description: 'We provide maintenance support to prevent downtime, minimize disruption, and ensure optimal performance of your infrastructure and operations.',
    icon: <Wrench size={28} />,
  },
  {
    id: '03',
    title: 'Upgrade',
    description: 'Our upgrade solutions optimize efficiency and scale production, ensuring your infrastructure can meet growing demands.',
    icon: <TrendingUp size={28} />,
  }
];

const OneStopShop = () => {
  return (
    <section className="py-10 md:py-12overflow-hidden">
           <hr className='bg-gray-500 text-gray-300 mb-8' />
      <div className="max-w-[1400px] mx-auto px-0 md:px-12">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">
          
          {/* =========================================
              LEFT: Cinematic Image, Floating Badge & Ticker
          ========================================= */}
          <div className="w-full lg:w-[45%]">
            
            {/* THIS FLEX CONTAINER SWAPS THE ORDER: Ticker on top for mobile, bottom for desktop */}
            <div className="flex flex-col lg:flex-col gap-10 lg:gap-8">
              <CertificationsTicker />
              {/* Image & Badge Wrapper */}
              <div className="relative w-full">
                
                {/* Main Image Container */}
                <div className="relative h-[500px] md:h-[650px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl group">
                  <img 
                    src={workerImg} 
                    alt="Worker in harness" 
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[10000ms]"
                  />
                  {/* Subtle dark gradient to make the image pop */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none"></div>
                </div>

                {/* Premium Floating Badge (Founded in 1998) */}
                <div className="absolute -bottom-8 -right-4 md:-right-10 bg-white/90 backdrop-blur-xl border border-white/50 p-5 md:p-6 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] flex items-center gap-4 animate-in zoom-in-95 duration-1000 delay-300">
                  <div className="bg-[#21a552] p-3 md:p-4 rounded-2xl text-white shadow-lg">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-0.5">Founded In</p>
                    <p className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-none">1998 <span className="text-[#21a552] text-xl">- Ohio</span></p>
                  </div>
                </div>

              </div>

              {/* The Scrolling Certifications Ticker */}
              

            </div>

          </div>

          {/* =========================================
              RIGHT: Headers & Interactive Numbered Cards
          ========================================= */}
          <div className="w-full lg:w-[55%] flex flex-col mt-10 lg:mt-0">
            
            {/* Headers */}
            <div className="mb-10 md:mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#21a552]/10 border border-[#21a552]/20 text-[#21a552] text-xs font-bold tracking-[0.15em] uppercase mb-4">
                Streamlining Services For Maximum Efficiency
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                One-Stop Shop <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#21a552] to-[#147a3a]">Projects</span>
              </h2>
            </div>

            {/* The Stacked Interactive Cards */}
            <div className="flex flex-col gap-4 md:gap-5">
              {servicesList.map((item, index) => (
                <div 
                  key={item.id} 
                  className="group relative bg-white border border-gray-100 p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden cursor-default"
                >
                  
                  {/* Left Hover Border Growth */}
                  <div className="absolute top-0 left-0 w-[1px] h-0 bg-[#21a552] group-hover:h-full transition-all duration-500 ease-out"></div>

                  {/* Giant Faded Watermark Number */}
                  <div className="absolute -top-6 -right-4 text-8xl md:text-[120px] font-black text-slate-50 opacity-50 group-hover:scale-110 group-hover:opacity-100 group-hover:text-green-50 transition-all duration-700 pointer-events-none">
                    {item.id}
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-5 md:gap-6">
                    
                    {/* Icon Box */}
                    <div className="w-14 h-14 md:w-16 md:h-16 shrink-0 bg-slate-50 text-slate-400 group-hover:bg-[#21a552] group-hover:text-white rounded-2xl flex items-center justify-center transition-colors duration-500 shadow-inner">
                      {item.icon}
                    </div>

                    {/* Text */}
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 group-hover:text-[#21a552] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                        {item.description}
                      </p>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default OneStopShop;