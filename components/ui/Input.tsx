import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, id, className, error, ...props }) => {
  const inputId = id || `input-${label.replace(/\s+/g, '-').toLowerCase()}`;
  const errorId = error ? `${inputId}-error` : undefined;

  const baseInputClasses = "w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-md shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2";
  const normalBorderClasses = "border-slate-300 dark:border-slate-600 focus:ring-brand-primary-500 focus:border-brand-primary-500";
  const errorBorderClasses = "border-red-500 dark:border-red-500 focus:ring-red-500 focus:border-red-500";

  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={inputId} className="mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <input
        id={inputId}
        className={`${baseInputClasses} ${error ? errorBorderClasses : normalBorderClasses}`}
        aria-invalid={!!error}
        aria-describedby={errorId}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;