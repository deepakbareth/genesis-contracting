import React from 'react';

const ServiceTile = ({ Icon, title }) => {
  return (
    <div className="group bg-white border border-gray-100 p-4 sm:p-5 rounded-2xl shadow-md  transition-all flex items-center gap-4 cursor-default">
      <div className="p-3 bg-slate-50 rounded-xl text-[#55d484] group-hover:bg-[#55d484]/10 group-hover:text-[#55d484] transition-colors shrink-0">
        <Icon size={20} className="sm:w-[22px] sm:h-[22px]" />
      </div>
      <span className="font-bold text-[15px] sm:text-base text-slate-700 group-hover:text-slate-900 transition-colors">
        {title}
      </span>
    </div>
  );
};

export default ServiceTile;