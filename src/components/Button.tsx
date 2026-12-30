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
    'inline-flex items-center justify-center gap-2.5 font-semibold tracking-wide rounded-full transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#ffd01a] via-[#f5b700] to-[#e09600] text-[#050505] hover:shadow-[0_0_32px_rgba(255,208,26,0.38)] hover:brightness-105',
    secondary:
      'bg-white/[0.04] text-[#faf7ee] border border-[#faf7ee]/20 hover:border-[#ffd01a]/60 hover:text-[#ffd01a]',
    outline:
      'bg-transparent text-[#ffd01a] border border-[#ffd01a]/55 hover:bg-[#ffd01a] hover:text-[#050505]',
  };

  const sizeStyles = {
    sm: 'px-5 py-2 text-xs uppercase tracking-[0.14em]',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-sm md:text-base',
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
