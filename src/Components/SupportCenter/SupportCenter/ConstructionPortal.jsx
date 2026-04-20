import React from 'react';
import { motion } from 'framer-motion';
import ProjectHero from './ProjectHero';
import ContentPortal from './ContentPortal';
import MinimalForm from './MinimalForm';

// Use the data you provided
const servicesData = [
  { question: "What is the bid process for infrastructure projects?", answer: "Genesis has developed a sophisticated bid process..." },
  { question: "Does Genesis provide equipment and materials...", answer: "Genesis is capable of providing all equipment..." },
  { question: "How does Genesis manage permits...", answer: "At Genesis, we expertly manage the permitting..." },
  { question: "What are the different project delivery...", answer: "Whether your project is pre-engineered..." },
  { question: "What is Genesis financing aproach...", answer: "Our company manages projects using its own cash flow..." }
];

const ConstructionPortal = () => {
  return (
    // Set a deep navy or dark charcoal base
    <div className="min-h-screen bg-[#0a0f1e] text-white font-sans overflow-x-hidden relative">
      
      {/* Immersive Background Hero (Background Image) */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0 opacity-20"
      >
        <img 
          src="https://images.unsplash.com/photo-1541976844346-f18aeac57b06?q=80&w=2000" // Example modern construction shot
          alt="Construction Infrastructure"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Main Content (3-Child Layout) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
        
        {/* Left Column (Children 1 & 2) */}
        <div className="lg:col-span-8 space-y-24">
          <ProjectHero />
          <ContentPortal data={servicesData} />
        </div>

        {/* Right Column (Child 3) */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 sticky top-16"
        }
          <MinimalForm />
        </motion.div>
      </div>
    </div>
  );
};

export default ConstructionPortal;