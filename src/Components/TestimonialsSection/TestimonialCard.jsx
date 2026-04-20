import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ name, role, quote, icon, isMiddle }) => {
  return (
    <div 
      className={`relative bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_10px_40px_rgb(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-500 flex flex-col h-full border border-slate-100 group `}
    >
      {/* Giant Decorative Quote Mark */}
      <Quote 
        size={120} 
        className="absolute top-6 right-6 text-slate-50 opacity-50 group-hover:text-[#21a552]/5 transition-colors duration-500 rotate-180 pointer-events-none" 
        strokeWidth={1}
      />

      {/* Header: Icon & Stars */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        {/* <div className="w-14 h-14 bg-slate-50 text-[#21a552] rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-[#21a552] group-hover:text-white transition-colors duration-500">
          {icon}
        </div> */}
          {/* Author Footer */}
      <div className="relative z-10 border-t border-slate-100 ">
        <h4 className="font-extrabold text-slate-900 text-lg">{name}</h4>
        <p className="text-[#21a552] font-bold text-xs tracking-wider uppercase mt-1">{role}</p>
      </div>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className="fill-[#21a552] text-[#21a552]" />
          ))}
        </div>
      </div>

      {/* The Quote */}
      <p className="text-slate-600 leading-relaxed mb-10 flex-grow relative z-10 text-sm md:text-base">
        "{quote}"
      </p>


    </div>
  );
};

export default TestimonialCard;