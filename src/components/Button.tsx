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
    'font-display inline-flex items-center justify-center gap-2 font-bold rounded-full border-[2.5px] border-[#0d0d12] transition-all duration-150 cursor-pointer shadow-[4px_4px_0_#0d0d12] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0_#0d0d12] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#0d0d12] disabled:opacity-60 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-[#f5c400] text-[#0d0d12] hover:bg-[#ffcf26]',
    secondary: 'bg-white text-[#0d0d12] hover:bg-[#fef6d8]',
    outline: 'bg-[#0d0d12] text-[#f5c400] hover:bg-[#262632]',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm md:text-base',
    lg: 'px-8 py-3.5 text-base md:text-lg',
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
