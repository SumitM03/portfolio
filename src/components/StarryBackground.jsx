import React, { useMemo } from 'react';
import './StarryBackground.css';

const generateStars = (count, size, color) => {
  let value = `${Math.floor(Math.random() * 2000)}px ${Math.floor(Math.random() * 2000)}px ${color}`;
  for (let i = 1; i < count; i++) {
    value += `, ${Math.floor(Math.random() * 2000)}px ${Math.floor(Math.random() * 2000)}px ${color}`;
  }
  return value;
};

const StarryBackground = ({ theme }) => {
  // Generate different star layers only once
  const starsSmall = useMemo(() => generateStars(700, 1, '#ffffff'), []);
  const starsMedium = useMemo(() => generateStars(200, 2, '#ffffff'), []);
  const starsLarge = useMemo(() => generateStars(50, 3, '#ffffff'), []);

  return (
    <div className={`starry-bg-wrapper ${theme}`}>
      {/* Neon glowing ambient lights */}
      <div className="ambient-light light-1"></div>
      <div className="ambient-light light-2"></div>
      <div className="ambient-light light-3"></div>
      
      {/* Stars only visible in dark mode or semi-visible in light */}
      <div className={`stars-container ${theme === 'light' ? 'stars-hidden' : ''}`}>
        <div className="stars-small" style={{ boxShadow: starsSmall }}></div>
        <div className="stars-medium" style={{ boxShadow: starsMedium }}></div>
        <div className="stars-large" style={{ boxShadow: starsLarge }}></div>
      </div>
    </div>
  );
};

export default StarryBackground;
