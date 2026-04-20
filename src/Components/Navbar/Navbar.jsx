import genesis from '../../assets/genesisLogo.png';
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight, Mail, ChevronDown } from 'lucide-react'; // Removed Search import

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <>
      {/* Floating Wrapper */}
      <div className={`fixed left-1/2 -translate-x-1/2 z-50 w-full transition-all duration-500 ease-in-out ${
        scrolled ? 'top-2 max-w-[98%] md:max-w-[95%] lg:max-w-7xl' : 'top-0 md:top-4 max-w-full lg:max-w-[95%] xl:max-w-[1400px]'
      }`}>
        
        {/* The Frosted Glass Pill */}
        {/* CHANGED: Reduced padding (py-1.5 / py-2) for a slimmer navbar */}
        <nav className={`relative transition-all duration-500 overflow-visible ${
          scrolled 
            ? 'bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full py-1.5 px-4 md:px-6' 
            : 'bg-white/10 backdrop-blur-md border border-white/20 shadow-sm rounded-full md:rounded-full py-2 md:py-2.5 mx-2 my-2 px-4 md:px-8'
        }`}>
          
          <div className="flex items-center justify-between w-full gap-4 lg:gap-6">
            
            {/* 1. Logo & Tagline Area */}
            <div className="flex items-center gap-2 xl:gap-3 shrink-0">
              <div className="bg-white/90 p-1.5 rounded-2xl shadow-sm shrink-0">
                {/* CHANGED: Increased logo size (h-10 to h-14) */}
                <img src={genesis} alt="Genesis Contracting" className="h-10 md:h-14 w-auto transition-transform hover:scale-105" />
              </div>
              <div className={`hidden xl:block h-8 w-[1px] mx-1 transition-colors ${scrolled ? 'bg-gray-400/30' : 'bg-white/30'}`}></div>
              <p className={`hidden xl:block text-[10px] font-bold tracking-wider uppercase leading-tight whitespace-nowrap transition-colors ${scrolled ? 'text-gray-800' : 'text-white'}`}>
                We know alternative <br/> <span className="text-[#21a552]">fuel systems</span>
              </p>
            </div>

            {/* REMOVED: Mobile Search Bar */}

            {/* 2. Main Navigation Links (Desktop) */}
            <div className="hidden lg:flex items-center justify-center flex-1 gap-4 xl:gap-8 whitespace-nowrap shrink-0">
              <a href="#home" className={`group relative text-[20px] font-bold transition-colors py-2 ${scrolled ? 'text-gray-800 hover:text-green-700' : 'text-white hover:text-green-400'}`}>
                Home
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#21a552] transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
              
              <div className="group relative py-2">
                <button className={`flex items-center gap-1 text-[20px] font-bold transition-colors ${scrolled ? 'text-gray-800 hover:text-green-700' : 'text-white hover:text-green-400'}`}>
                  Services <ChevronDown size={16} className="mt-0.5 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 opacity-0 translate-y-4 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300">
                  <div className="bg-white/95 backdrop-blur-xl border border-gray-100 shadow-xl rounded-2xl p-2 flex flex-col gap-1">
                    <a href="#cng" className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-xl transition-colors">CNG Systems</a>
                    <a href="#lng" className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-xl transition-colors">LNG Solutions</a>
                    <a href="#ev" className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-xl transition-colors">EV Charging</a>
                  </div>
                </div>
              </div>

              <a href="#about" className={`group relative text-[20px] font-bold transition-colors py-2 ${scrolled ? 'text-gray-800 hover:text-green-700' : 'text-white hover:text-green-400'}`}>
                About
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#21a552] transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
              <a href="#contact" className={`group relative text-[20px] font-bold transition-colors py-2 ${scrolled ? 'text-gray-800 hover:text-green-700' : 'text-white hover:text-green-400'}`}>
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#21a552] transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            </div>

            {/* 3. Utilities & Actions Section */}
            <div className="flex items-center gap-3 xl:gap-5 shrink-0 ml-auto">
              
              {/* REMOVED: Desktop Search Input */}

              {/* Contact Info */}
              <div className={`hidden lg:flex items-center gap-3 border-l pl-4 transition-colors ${scrolled ? 'border-gray-400/30' : 'border-white/30'}`}>
                
                {/* CHANGED: Interactive Email Icon with Tooltip instead of full text */}
                <div className="relative group flex items-center justify-center">
                  <a 
                    href="mailto:MRoller@genesis-contracting.com" 
                    className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 hover:scale-110 ${scrolled ? 'bg-gray-100 hover:bg-green-100 text-gray-600 hover:text-green-600' : 'bg-white/10 hover:bg-[#21a552] text-white'}`}
                  >
                    <Mail size={16} />
                  </a>
                  {/* The Tooltip */}
                  <div className="absolute top-[130%] left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-800 text-white text-xs font-semibold rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap shadow-xl">
                    MRoller@genesis-contracting.com
                    {/* Tooltip triangle pointer */}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-slate-800"></div>
                  </div>
                </div>

                <a href="tel:4194663262" className={`flex items-center gap-1.5 font-bold text-[13px] whitespace-nowrap transition-colors ${scrolled ? 'text-gray-800 hover:text-green-700' : 'text-white hover:text-green-400'}`}>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${scrolled ? 'bg-gray-100' : 'bg-white/10'}`}>
                    <Phone size={14} className={scrolled ? 'text-[#21a552]' : 'text-white'} />
                  </div>
                  <span className="hidden xl:block">(419) 466-3262</span>
                </a>
              </div>

              {/* CTA Button */}
              <button className="hidden md:flex group relative items-center gap-1.5 bg-[#55d484] hover:bg-[#49a66b] text-gray-700 px-5 xl:px-6 py-2.5 rounded-full font-bold text-xs xl:text-sm shadow-[0_0_20px_rgba(33,165,82,0.2)] transition-all hover:-translate-y-0.5 active:scale-95 shrink-0">
                Request Service
                <ArrowRight size={14} className="xl:w-4 xl:h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Mobile Menu Toggle */}
              <button onClick={() => setIsOpen(!isOpen)} className={`lg:hidden p-2 rounded-full border shadow-sm transition-colors shrink-0 ${scrolled ? 'text-gray-900 bg-white/50 border-white/60' : 'text-white bg-white/10 border-white/20'}`}>
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </nav>

        {/* 4. Mobile Menu Overlay (Untouched) */}
        <div className={`absolute top-[110%] left-0 w-full transition-all duration-300 lg:hidden ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}>
          <div className="bg-white/95 backdrop-blur-2xl border border-white/60 shadow-2xl rounded-3xl p-6 mx-2 max-h-[80vh] overflow-y-auto">
            
            <div className="space-y-2 font-bold text-gray-900">
              <a href="#home" className="block hover:text-green-600 hover:bg-green-50 px-4 py-3 rounded-xl transition-colors">Home</a>
              
              <div>
                <button 
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between hover:text-green-600 hover:bg-green-50 px-4 py-3 rounded-xl transition-colors"
                >
                  Services
                  <ChevronDown size={18} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 px-4 ${mobileServicesOpen ? 'max-h-40 mt-1' : 'max-h-0'}`}>
                  <div className="flex flex-col gap-2 border-l-2 border-green-200 ml-2 pl-4 py-2">
                    <a href="#cng" className="text-sm text-gray-600 hover:text-green-600">CNG Systems</a>
                    <a href="#lng" className="text-sm text-gray-600 hover:text-green-600">LNG Solutions</a>
                    <a href="#ev" className="text-sm text-gray-600 hover:text-green-600">EV Charging</a>
                  </div>
                </div>
              </div>

              <a href="#about" className="block hover:text-green-600 hover:bg-green-50 px-4 py-3 rounded-xl transition-colors">About</a>
              <a href="#contact" className="block hover:text-green-600 hover:bg-green-50 px-4 py-3 rounded-xl transition-colors">Contact</a>
            </div>

            <hr className="my-6 border-gray-200" />

            <div className="space-y-4 mb-6 px-2">
              <a href="mailto:MRoller@genesis-contracting.com" className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-green-600">
                <div className="bg-green-50 p-2.5 rounded-full text-green-600"><Mail size={16} /></div>
                MRoller@genesis-contracting.com
              </a>
              <a href="tel:4194663262" className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-green-600">
                <div className="bg-green-50 p-2.5 rounded-full text-green-600"><Phone size={16} /></div>
                (419) 466-3262
              </a>
            </div>
            
            <button className="w-full flex items-center justify-center gap-2 bg-[#21a552] text-white py-4 rounded-2xl font-bold shadow-lg shadow-green-600/20 active:scale-95 transition-transform">
              Request Service
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;