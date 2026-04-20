import React from 'react';

// Replace these with your actual logo imports
import isnLogo from '../../assets/images/icon1.png';
import swagelokLogo from '../../assets/images/icon2.png';
import avettaLogo from '../../assets/images/icon3.png';
import oshaLogo from '../../assets/images/icon4.png';

const logos = [
  { 
    id: 1, 
    src: isnLogo, 
    alt: 'ISNetworld', 
    sizing: 'max-w-[150px] h-[120px] w-auto' 
  },
  { 
    id: 2, 
    src: swagelokLogo, 
    alt: 'Swagelok', 
    sizing: 'max-w-[150px] h-[100px] w-auto' 
  },
  { 
    id: 3, 
    src: avettaLogo, 
    alt: 'Avetta', 
    sizing: 'max-w-[150px] h-[100px] w-auto' 
  },
  { 
    id: 4, 
    src: oshaLogo, 
    alt: 'OSHA 30 Hour', 
    // Specifically capped so the boxy shape doesn't overpower the others
    sizing: 'max-w-[65px] md:max-h-[80px] w-auto' 
  },
];

const CertificationsTicker = () => {
  return (
    <div className="w-full overflow-hidden relative pt-4 mt-4 bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      
      {/* Enhanced Title with subtle divider lines */}
      <div className="flex items-center justify-center gap-4  px-8 relative z-10">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-slate-200"></div>
        <p className="text-center text-[15px] md:text-xs font-bold tracking-[0.25em] text-slate-400 uppercase m-0">
          Certified & Trusted By
        </p>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-slate-200"></div>
      </div>

      {/* Inline CSS for the infinite marquee animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.3333%); } 
        }
        .animate-marquee {
          animation: marquee 20s linear infinite; 
        }
      `}} />

      {/* Ticker Track Container */}
      <div className="flex w-max animate-marquee  items-center">
        {/* Render the logos 3 times so it seamlessly loops without a jump on massive screens */}
        {[...logos, ...logos, ...logos].map((logo, index) => (
          
          /* REMOVED: grayscale, hover effects. INCREASED: Width to give them room to be bigger */
          <div 
            key={index} 
            className="flex items-center pl-4 pr-4 justify-center w-[160px] md:w-[150px] "
          >
            <img 
              src={logo.src} 
              alt={logo.alt} 
              className={`object-cover ${logo.sizing}`}
            />
          </div>
        ))}
      </div>
      
      {/* Enhanced soft gradient fades on the left and right edges */}
      <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none z-10"></div>
      <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none z-10"></div>
      
    </div>
  );
};

export default CertificationsTicker;