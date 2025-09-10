import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {

  const baseClasses = 'bg-white dark:bg-brand-dark/50 border border-gray-200/80 dark:border-gray-700/60 rounded-lg shadow-sm overflow-hidden transition-all duration-300';
  const interactiveClasses = onClick ? 'cursor-pointer hover:shadow-md dark:hover:border-gray-600/80' : '';

  return (
    <div
      className={`${baseClasses} ${interactiveClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;