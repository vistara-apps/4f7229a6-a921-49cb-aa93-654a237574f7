'use client';

import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  const hoverStyles = hover ? 'hover:bg-opacity-80 hover:-translate-y-1' : '';
  
  return (
    <div className={`glass-card p-6 transition-all duration-200 ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
}
