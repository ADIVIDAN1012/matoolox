import React, { useState, useEffect, useRef } from 'react';

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m6 9 6 6 6-6"></path>
    </svg>
);

interface SingleSelectDropdownProps {
    label: string;
    options: Record<string, string>;
    selectedOption: string;
    onChange: (selected: string) => void;
}

const SingleSelectDropdown: React.FC<SingleSelectDropdownProps> = ({ label, options, selectedOption, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const handleOptionSelect = (optionKey: string) => {
        onChange(optionKey);
        setIsOpen(false);
    };
    
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);
    
    const buttonLabel = options[selectedOption] || "Select an option";

    return (
        <div className="relative" ref={wrapperRef}>
            <label className="mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 block">
                {label}
            </label>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary-500 focus:border-brand-primary-500"
            >
                <span>{buttonLabel}</span>
                <ChevronDownIcon className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    <ul className="p-1">
                        {Object.entries(options).map(([key, value]) => (
                             <li key={key}>
                                <button
                                    type="button"
                                    onClick={() => handleOptionSelect(key)}
                                    className={`w-full text-left px-3 py-2 rounded-md text-sm hover:bg-slate-100 dark:hover:bg-slate-700 ${selectedOption === key ? 'font-semibold text-brand-primary-600 dark:text-brand-primary-400' : 'text-slate-700 dark:text-slate-300'}`}
                                >
                                    {value}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default SingleSelectDropdown;