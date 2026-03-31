import React from 'react';

const SandalIcon = ({ size = 28, color = "#ffffff", className = "" }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Girls Sandal Shape - Sole */}
      <path d="M4 16L6 20H18L20 16H22L20 12L18 8H6L4 12L2 16H4Z" fill={color} stroke={color} strokeWidth="1.2"/>
      
      {/* Strap details */}
      <path d="M6 12L7 8H17L18 12" stroke={color} strokeWidth="1" fill="none"/>
      <path d="M8 20L8.5 16H15.5L16 20" stroke={color} strokeWidth="1" fill="none"/>
      
      {/* Decorative flower for girls sandal */}
      <circle cx="12" cy="10" r="1.5" fill="#ff4757" stroke={color} strokeWidth="0.5"/>
      <path d="M12 7L13 9H11L12 7Z" fill="#ff4757"/>
      <path d="M9 10L11 11L9 12L8 10H9Z" fill="#ff4757"/>
      <path d="M15 10L13 11L15 12L16 10H15Z" fill="#ff4757"/>
      <path d="M7.5 8L9 9L7.5 10L6.5 8.5L7.5 8Z" fill="#ffc107"/>
      <path d="M16.5 8L15 9L16.5 10L17.5 8.5L16.5 8Z" fill="#ffc107"/>
      
      {/* Small decorative dots */}
      <circle cx="10" cy="14" r="0.8" fill="#ffc107"/>
      <circle cx="14" cy="14" r="0.8" fill="#ffc107"/>
    </svg>
  );
};

export default SandalIcon;
