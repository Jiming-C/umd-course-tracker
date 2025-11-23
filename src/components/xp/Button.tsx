import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: 'default' | 'success' | 'danger';
}

const Button = ({ children, className, variant = 'default', ...props }: ButtonProps) => {
    const variants = {
        default: 'from-[#f3f4f5] to-[#dcdcdc] border-[#003c74] text-black hover:brightness-105 active:brightness-95',
        success: 'from-[#eaf6ea] to-[#d6e9d6] border-[#3c763d] text-[#3c763d] hover:brightness-105 active:brightness-95',
        danger: 'from-[#f2dede] to-[#ebcccc] border-[#a94442] text-[#a94442] hover:brightness-105 active:brightness-95',
    };

    return (
        <button
            className={cn(
                'relative flex items-center justify-center rounded-[3px] border px-3 py-1 text-xs font-normal shadow-sm transition-all bg-gradient-to-b active:shadow-inner disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
