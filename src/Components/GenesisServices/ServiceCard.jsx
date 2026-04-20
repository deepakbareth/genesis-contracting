import React from 'react';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ title, description, icon }) => {
  return (
    <div className="group bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
      
      {/* Icon Box: Flips from light green to solid green on hover */}
      <div className="w-16 h-16 bg-[#21a552]/10 text-[#21a552] group-hover:bg-[#21a552] group-hover:text-white rounded-2xl flex items-center justify-center mb-6 transition-colors duration-500 shadow-inner">
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
        {title}
      </h3>
      
      <p className="text-slate-500 leading-relaxed mb-8 flex-grow">
        {description}
      </p>

      {/* Action Button */}
      <div className="flex items-center gap-2 cursor-pointer text-[#21a552] font-bold text-sm uppercase tracking-wider mt-auto group-hover:text-[#16823f] transition-colors">
        Read More 
        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
      </div>

    </div>
  );
};

export default ServiceCard;