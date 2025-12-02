import React, { useState, useEffect, useRef } from 'react';

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m6 9 6 6 6-6"></path>
    </svg>
);

interface MultiSelectDropdownProps {
    label: string;
    options: Record<string, string>;
    selectedOptions: string[];
    onChange: (selected: string[]) => void;
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({ label, options, selectedOptions, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const handleOptionToggle = (optionKey: string) => {
        const newSelected = selectedOptions.includes(optionKey)
            ? selectedOptions.filter(k => k !== optionKey)
            : [...selectedOptions, optionKey];
        onChange(newSelected);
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
    
    const allOptionsSelected = selectedOptions.length === Object.keys(options).length;
    const buttonLabel = allOptionsSelected ? "All gates selected" : `${selectedOptions.length} gate(s) selected`;

    return (
        <div className="relative">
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
                    <ul className="p-2 space-y-1">
                        {Object.entries(options).map(([key, value]) => (
                             <li key={key}>
                                <label className="flex items-center space-x-3 px-2 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={selectedOptions.includes(key)}
                                        onChange={() => handleOptionToggle(key)}
                                        className="h-4 w-4 rounded border-gray-300 text-brand-primary-600 focus:ring-brand-primary-500"
                                    />
                                    <span className="text-sm text-slate-700 dark:text-slate-300">{value}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default MultiSelectDropdown;