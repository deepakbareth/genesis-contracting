import React, { useState, useEffect } from 'react';
import { PenTool, Calculator, FileCheck2, Key, Factory, ShieldCheck, Leaf } from 'lucide-react';
import installationImg from '../../assets/images/h5.jpg'; // Replace with your actual image import
import ServiceTile from './ServiceTiles';

// Data for the mini-carousel inside the floating card
const partnershipSlides = [
  {
    icon: <Factory size={32} strokeWidth={1.5} />,
    title: "We are committed to lasting partnerships",
  },
  {
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    title: "Dedicated to the highest safety standards",
  },
  {
    icon: <Leaf size={32} strokeWidth={1.5} />,
    title: "Innovating for a sustainable future",
  }
];

const servicesList = [
  { id: 1, title: 'Product design', Icon: FileCheck2 },
  { id: 2, title: 'Competitive bidding', Icon: FileCheck2 },
  { id: 3, title: 'Permit processing', Icon: FileCheck2 },
  { id: 4, title: 'Turn-key services', Icon: FileCheck2 },
];
// const servicesList = [
//   { id: 1, title: 'Product design', Icon: PenTool },
//   { id: 2, title: 'Competitive bidding', Icon: Calculator },
//   { id: 3, title: 'Permit processing', Icon: FileCheck2 },
//   { id: 4, title: 'Turn-key services', Icon: Key },
// ];

const InfrastructureSection = () => {
  // State to manage the functional carousel
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play logic for the mini-carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === partnershipSlides.length - 1 ? 0 : prev + 1));
    }, 4000); // Changes every 4 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-10 md:py-12 bg-white overflow-hidden relative">
         <hr className='bg-gray-500 text-gray-300 mb-8' />
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 rounded-l-[100px] -z-10 transform translate-x-10"></div>

      <div className="max-w-[1400px] mx-auto px-0 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-1 lg:gap-24 items-center">
          
          {/* =========================================
              LEFT COLUMN: Text & Service Tiles
          ========================================= */}
          <div className="flex flex-col relative z-10">
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1e293b] tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700">
              Building Infrastructure <br className="hidden sm:block" />
              <span className="text-[#334155]">& Client Relationships</span>
            </h2>
            
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#21a552] mt-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              We build alternative fuel systems for sustainable progress.
            </h3>
            
            <p className="text-base sm:text-lg text-slate-500 mt-5 sm:mt-6 max-w-xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              As a general and mechanical contractor, we excel in providing an array of unparalleled services, including:
            </p>

            {/* Service Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-8 sm:mt-10 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
  {servicesList.map((service) => (
    <ServiceTile 
      key={service.id} 
      Icon={service.Icon} 
      title={service.title} 
    />
    
  ))}
</div>
          </div>

          {/* =========================================
              RIGHT COLUMN: Image & Floating Panel
          ========================================= */}
          <div className="relative mt-12 lg:mt-0 animate-in fade-in zoom-in-95 duration-1000 delay-300 pb-16 sm:pb-0">
            
            {/* Main Image */}
            <div className="relative h-[400px] sm:h-[550px] lg:h-[650px] w-full lg:w-[90%] ml-auto rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                // Replace with your actual image import
                src={installationImg} 
                alt="Electrical panel installation" 
                className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-[10000ms]"
              />
              <div className="absolute inset-0 border-[4px] sm:border-[6px] border-white/10 rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] pointer-events-none"></div>
            </div>

            {/* Functional Floating Carousel Card */}
            <div className="absolute -bottom-10 left-[5%] w-[90%] sm:w-[320px] sm:-bottom-10 sm:-left-10 lg:-bottom-12 lg:-left-16 bg-white/95 backdrop-blur-xl border border-white p-6 sm:p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] group z-20">
              
              <div className="absolute top-0 left-6 sm:left-8 w-10 sm:w-12 h-1.5 bg-[#21a552] rounded-b-full"></div>

              {/* Carousel Content Container */}
              <div className="relative min-h-[160px] sm:min-h-[180px]">
                {partnershipSlides.map((slide, index) => (
                  <div 
                    key={index}
                    className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                      index === currentSlide ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-4 pointer-events-none'
                    }`}
                  >
                    <div className="bg-slate-50 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 text-[#21a552] shadow-inner border border-gray-100">
                      {slide.icon}
                    </div>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug tracking-tight">
                      {slide.title}
                    </h4>
                  </div>
                ))}
              </div>

              {/* Functional Indicator Dots */}
              <div className="flex items-center gap-2 mt-4 sm:mt-6 pt-5 sm:pt-6 border-t border-gray-100">
                {partnershipSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'w-6 sm:w-8 bg-[#21a552]' 
                        : 'w-2 bg-gray-200 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
              
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;