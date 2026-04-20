import React from 'react';
// import { Linkedin } from 'lucide-react'; // Make sure this is imported!



const LeadershipCard = ({ name, role, bio, image }) => {
  return (
    <div className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all duration-500 border border-slate-100 hover:border-slate-200 flex flex-col h-full hover:-translate-y-2 cursor-default">
      <div>  
       
        </div>     {/* UPGRADE 1: "Card-in-Card" Profile Image with internal margins */}
      <div className="relative h-64 md:h-72 w-auto m-2 md:m-3 mb-0 overflow-hidden bg-slate-100 rounded-3xl">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-[800ms] ease-out"
        />
        
        {/* Subtle overlay gradient that only appears on hover so the button is visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* UPGRADE 3: Fixed Social Action Button */}
        {/* <a 
          href="#" 
          className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-full text-slate-500 hover:text-[#0a66c2] shadow-[0_8px_16px_rgb(0,0,0,0.1)] translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out"
        >
          <Linkedin size={18} strokeWidth={2.5} />
        </a> */}
      </div>

      {/* Content Area */}
      <div className="p-6 md:p-8 pt-5 flex flex-col flex-grow">
        
        <h4 className="text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">
          {name}
        </h4>
        
        {/* UPGRADE 2: Sleek UI Badge for the Role */}
        <div className="mb-5">
          <span className="inline-block bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-lg">
            {role}
          </span>
        </div>
        
        {/* Bio Text */}
        <p className="text-slate-500 text-sm leading-relaxed flex-grow font-medium">
          {bio}
        </p>
        
      </div>

    </div>
  );
};

export default LeadershipCard;