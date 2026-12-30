import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#F5C400] via-[#FFD84D] to-[#FF9F1C] text-black shadow-[0_10px_30px_-10px_rgba(245,196,0,0.55)] hover:shadow-[0_16px_40px_-8px_rgba(245,196,0,0.7)] hover:-translate-y-0.5',
    secondary:
      'bg-white/5 text-white border border-white/15 backdrop-blur-md hover:bg-white/12 hover:border-white/30 hover:-translate-y-0.5',
    outline:
      'bg-transparent text-accent border border-accent/60 hover:bg-accent hover:text-black hover:border-accent hover:shadow-[0_10px_25px_-8px_rgba(245,196,0,0.5)] hover:-translate-y-0.5',
  };

  const sizeStyles = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-6 py-3 text-sm md:text-base',
    lg: 'px-8 py-4 text-base md:text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
