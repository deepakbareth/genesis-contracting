// Replace these with the actual image imports
import mattImg from '../../assets/images/own1.jpg';
import johnImg from '../../assets/images/own2.jpg';
import jamesImg from '../../assets/images/own4.jpg';


import React from 'react';
import LeadershipCard from './LeadershipCard';


const leadershipData = [
  {
    id: 1,
    name: 'Matt Roller',
    role: 'Senior Project Manager & Founder',
    image: mattImg,
    bio: "With all the changes we're seeing in the alternative fueling industry including electrical vehicle (EV) filling we are extremely excited for future growth and expansion."
  },
  {
    id: 2,
    name: 'John Lang',
    role: 'President',
    image: johnImg,
    bio: "After being in the construction industry for over 30 years the path to this point amazes me. We continue to expand in the alternative field keeping our business goals of honesty and quality that speaks volumes."
  },
  {
    id: 3,
    name: 'James Gordon',
    role: 'CFO',
    image: jamesImg,
    bio: "The foundation of our business is based on trusting relationships with each other, our employees, clients, and customers. We are a team of professionals with mid-west values that strives for the best in everything we do."
  }
];

const LeadershipSection = () => {
  return (
    <section className="py-14 md:py-12 bg-slate-50 font-sans">
        <hr className='text-gray-300 mb-8 '/>
      <div className="max-w-[1400px] mx-auto px-0 md:px-12">
        
        {/* Clean, Modern Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-slate-400 uppercase mb-4">
            Our Team
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Meet the Leadership
          </h3>
        </div>

        {/* The Grid: 1 column on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          
          {leadershipData.map((leader, index) => (
            <div 
              key={leader.id} 
              className="animate-in fade-in slide-in-from-bottom-8 duration-700 h-full"
              style={{ animationFillMode: 'both', animationDelay: `${index * 150}ms` }}
            >
              <LeadershipCard 
                name={leader.name}
                role={leader.role}
                bio={leader.bio}
                image={leader.image}
              />
            
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default LeadershipSection;