import React from 'react';
import { Zap, Droplets, Fuel, Wrench, Pickaxe, RefreshCw } from 'lucide-react';
import ServiceCard from './ServiceCard'; // Import the child component

const servicesData = [
  {
    id: 1,
    title: 'EV Charging',
    icon: <Zap size={28} strokeWidth={1.5} />,
    description: 'Expert installation and maintenance of EV charging stations for commercial, industrial, and governmental clients. Seamless integration guaranteed.',
  },
  {
    id: 2,
    title: 'Hydrogen Systems',
    icon: <Droplets size={28} strokeWidth={1.5} />,
    description: 'Complete installation and integration of hydrogen fueling systems with strict adherence to local and fire codes from foundation to commissioning.',
  },
  {
    id: 3,
    title: 'CNG Fueling',
    icon: <Fuel size={28} strokeWidth={1.5} />,
    description: 'Expert installation, upgrade, and maintenance of CNG fueling systems with specialty and high-volume capabilities for commercial fleets.',
  },
  {
    id: 4,
    title: 'Maintenance',
    icon: <Wrench size={28} strokeWidth={1.5} />,
    description: 'Flexible and comprehensive maintenance services to ensure the longevity and optimal performance of your fueling infrastructure.',
  },
  {
    id: 5,
    title: 'Civil Concrete',
    icon: <Pickaxe size={28} strokeWidth={1.5} />,
    description: 'Innovative and cost-effective solutions for structural concrete repair, demolition, and heavy equipment foundation pouring.',
  },
  {
    id: 6,
    title: 'Upgrades & Mods',
    icon: <RefreshCw size={28} strokeWidth={1.5} />,
    description: 'Comprehensive upgrades and modifications to optimize efficiency and scale production, ensuring your infrastructure meets market demands.',
  }
];

const GenesisServices = () => {
  return (
    <section className="py-12 md:py-12  font-sans">
        <hr className='bg-gray-500 text-gray-300 mb-8' />
      <div className="max-w-[1400px] mx-auto px-0 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
       
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Genesis Contracting <br/>
            <span className="text-[#55d484]">Services</span>
          </h3>
        </div>

        {/* The Grid: 1 column on mobile, 2 on tablet, 3 on large desktops */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          
          {/* Mapping the Child Component */}
          {servicesData.map((service) => (
            <div key={service.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationFillMode: 'both', animationDelay: `${service.id * 100}ms` }}>
              <ServiceCard 
                title={service.title} 
                description={service.description} 
                icon={service.icon} 
              />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default GenesisServices;