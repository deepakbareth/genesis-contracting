import React from 'react';
import { ArrowRight, Building2, Wrench, Settings } from 'lucide-react';
import TestimonialCard from './TestimonialCard'; // Import the child

// The exact data extracted from your screenshots
const testimonialsData = [
  {
    id: 1,
    name: "Brian McManus",
    role: "City Engineer",
    quote: "Recently Genesis Contracting completed a project for the City of Midland's Jack Barstow Airport involving removal of three underground fuel tanks and installation of two new underground tanks. We are very pleased with the outcome of the project and the cooperation of Genesis.",
    icon: <Building2 size={24} />
  },
  {
    id: 2,
    name: "Bruce Stoehr",
    role: "Maintenance Supervisor",
    quote: "The project was to build two aviation fuel facilities at Fort Bragg. These are complex tasks involving frequent change orders. The facilities include aviation fuel facilities: fuel storage, bulk receipt and issue facilities, large vehicle dispensing facilities (including tactical), airport hydrant systems, roads, civil engineering, various laboratory and control buildings. In all Hawthorne construction activities Genesis has been 100% in charge of day to day control of the projects.",
    icon: <Wrench size={24} />
  },
  {
    id: 3,
    name: "Richard Dunham",
    role: "Maintenance Director",
    quote: "Thanks for the exceptional job your crew did removing our old gas tank and pump and installing our new equipment. The staff was very professional and we were informed of your plans and methods on a daily basis. The job was accomplished in a timely manner and exceeded the contract specs. Also, your staff did a great job of cleaning up and seeding the lawn around the excavated area and always did more than asked of them.",
    icon: <Settings size={24} />
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-14 md:py-12 bg-white font-sans">
        <hr className='text-gray-300 mb-8' />
      <div className="max-w-[1400px] mx-auto px-0 md:px-12">
        
        {/* Section Header: Flex layout to separate Title and Button */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-[0.2em] text-[#55d484] uppercase mb-4">
              Client Success
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Client Testimonials
            </h3>
          </div>
          
          <button className="group flex items-center gap-2 bg-[#55d484] hover:bg-[#1b8a44] text-white px-8 py-3.5 rounded-full font-bold shadow-[0_0_20px_rgba(33,165,82,0.2)] transition-all hover:-translate-y-0.5 active:scale-95 shrink-0">
            View All Reviews
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* The Grid: 1 col on mobile, 3 cols on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 pb-8">
          
          {testimonialsData.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="animate-in fade-in slide-in-from-bottom-8 duration-700 h-full" 
              style={{ animationFillMode: 'both', animationDelay: `${index * 150}ms` }}
            >
              <TestimonialCard 
                name={testimonial.name}
                role={testimonial.role}
                quote={testimonial.quote}
                icon={testimonial.icon}
                isMiddle={index === 1} // Passes true only to the middle card for the staggered look
              />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;