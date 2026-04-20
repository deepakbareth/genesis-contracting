import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`mb-4 overflow-hidden transition-all duration-500 rounded-2xl border ${
      isOpen ? 'bg-white border-green-500 shadow-xl scale-[1.01]' : 'bg-slate-50 border-slate-100 hover:bg-white hover:border-slate-200'
    }`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-6 text-left transition-all cursor-pointer"
      >
        <span className={`font-extrabold text-lg md:text-xl tracking-tight leading-tight pr-4 ${
          isOpen ? 'text-slate-900' : 'text-slate-600'
        }`}>
          {question}
        </span>
        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
          isOpen ? 'bg-green-600 text-white rotate-180' : 'bg-slate-200 text-slate-500'
        }`}>
          <ChevronDown size={20} />
        </div>
      </button>
      
      {/* Smooth Height Animation logic */}
      <div className={`transition-all duration-500 ease-in-out ${
        isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="p-8 pt-2 border-t border-slate-50">
          <p className="text-slate-500 text-base md:text-lg leading-relaxed whitespace-pre-line font-medium">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;