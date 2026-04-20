import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Wrench } from 'lucide-react';
import sliderImg1 from '../../assets/images/banner.jpg';
import sliderImg2 from '../../assets/images/h2.jpg';

const slides = [
  {
    id: 1,
    image: sliderImg1, // Replace with your local image
    subtitle: 'Genesis Contracting Services',
    title: 'Alternative',
    titleHighlight: 'Fueling Systems',
    description: 'Expert Mechanical Contractor delivering turnkey solutions for CNG, LNG, Hydrogen, and EV Charging Stations.',
    cta: 'Request a Meeting'
  },
  {
    id: 2,
    image: sliderImg2, // Replace with your local image
    subtitle: 'Genesis Contracting Services',
    title: 'Mantenance Services ',
    titleHighlight: 'System Modifications',
    description: 'From initial design and permitting to final inspection, we manage every aspect of your fueling infrastructure project.',
    cta: 'Discover More'
  }
];

const ModernSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000); 
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 800);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 800);
  };

  return (
    // THE MAGIC HAPPENS HERE: h-[80vh] for mobile, md:h-screen for full-screen desktop
    <div className="relative w-full h-[80vh] md:h-screen min-h-[550px]  overflow-hidden bg-slate-900">
      
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div 
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-[7000ms] ease-out ${
              index === currentSlide ? 'scale-105' : 'scale-100'
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/60 to-transparent" />
          
          {/* Content Wrapper */}
          <div className="absolute inset-0 flex items-center pt-24">
            <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
              <div className="max-w-2xl">
                
                <div className={`overflow-hidden mb-6 transition-all duration-700 delay-300 transform ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-500/10 border border-gray-500/20 text-gray-200 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm">
                    <Wrench size={12} />
                    {slide.subtitle}
                  </span>
                </div>

                <h1 className={`text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 transition-all duration-700 delay-500 transform ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  {slide.title} <br />
                  <span className="text-green-200">{slide.titleHighlight}</span>
                </h1>

                <p className={`text-lg md:text-xl text-gray-300 mb-10 leading-relaxed transition-all duration-700 delay-700 transform ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  {slide.description}
                </p>

                <div className={`transition-all duration-700 delay-[900ms] transform ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}>
                  <button className="group relative flex items-center gap-3 bg-[#fa8248] hover:bg-[#d9551a] text-white px-8 py-4 rounded-xl font-bold tracking-wide transition-all overflow-hidden">
                    <span className="relative z-10">{slide.cta}</span>
                    <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-20 flex items-center gap-4">
        <div className="flex items-center gap-2 mr-6">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-500 h-1.5 rounded-full ${
                idx === currentSlide ? 'w-8 bg-green-500' : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button 
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white transition-all hover:-translate-x-1"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white transition-all hover:translate-x-1"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default ModernSlider;