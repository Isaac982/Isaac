import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

const base =
  'inline-flex min-h-[52px] items-center justify-center rounded-full px-8 font-sans text-sm font-medium tracking-wide transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold/60';

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-gradient-to-r from-ember to-molten text-cream shadow-[0_12px_40px_-10px_rgba(198,54,43,0.55)] hover:shadow-[0_18px_50px_-8px_rgba(232,106,51,0.7)] hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'border border-cream/25 text-cream/90 hover:border-gold/60 hover:text-gold hover:-translate-y-0.5 active:translate-y-0',
};

export function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
