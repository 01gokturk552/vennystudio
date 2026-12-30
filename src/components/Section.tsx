import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bgColor?: 'primary' | 'secondary';
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  id,
  bgColor = 'primary',
}) => {
  const bgStyles = {
    primary: 'bg-background',
    secondary: 'bg-secondary-background',
  };
  
  return (
    <section
      id={id}
      className={`${bgStyles[bgColor]} py-20 md:py-32 ${className}`}
    >
      <div className="container mx-auto px-4 md:px-8">
        {children}
      </div>
    </section>
  );
};
