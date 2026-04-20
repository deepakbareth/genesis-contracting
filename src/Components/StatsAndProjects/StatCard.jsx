import React, { useState, useEffect } from 'react';

const StatCard = ({ icon: Icon, endValue, label, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);

  // Smooth counting animation that takes exactly 2 seconds regardless of the number size
  useEffect(() => {
    let startTime;
    const duration = 2000; // 2 seconds

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth deceleration at the end
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(Math.floor(easeOutQuart * endValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [endValue]);

  return (
    <div className="flex flex-col items-center justify-center p-6 relative group">
      
      {/* Icon */}
      <div className="mb-4 text-[#44d37a] group-hover:scale-110 group-hover:text-white transition-all duration-300">
        <Icon size={32} strokeWidth={1.5} />
      </div>

      {/* Animated Number */}
      <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight flex items-center">
        {prefix}
        {count.toLocaleString()} {/* Adds commas to numbers like 97,000 */}
        {suffix}
      </div>

      {/* Label */}
      <p className="text-sm md:text-base text-green-100 font-medium tracking-wide uppercase text-center">
        {label}
      </p>

    </div>
  );
};

export default StatCard;