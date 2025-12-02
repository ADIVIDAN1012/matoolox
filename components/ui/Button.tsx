import React from 'react';

// Spinner component inlined to avoid creating a new file
const Spinner: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={`animate-spin ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
    role="status"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);


interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, className = '', variant = 'primary', size = 'md', loading = false, ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] hover:scale-[1.03]';

  const variantClasses = {
    primary: 'bg-brand-primary-600 text-white hover:bg-brand-primary-700 focus:ring-brand-primary-500 shadow-sm hover:shadow-lg',
    outline: 'border border-slate-300 dark:border-slate-600 bg-transparent text-slate-700 dark:text-slate-200 hover:bg-brand-primary-50 dark:hover:bg-brand-primary-950/60 focus:ring-brand-primary-500',
    ghost: 'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-brand-primary-50 dark:hover:bg-brand-primary-950/60 focus:ring-brand-primary-500',
  };

  const sizeClasses = {
    sm: 'px-2.5 h-9 text-xs',
    md: 'px-4 h-11 text-sm',
    lg: 'px-6 h-12 text-base',
  };
  
  const spinnerSize = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6'
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <Spinner className={`${spinnerSize[size]}`} />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;