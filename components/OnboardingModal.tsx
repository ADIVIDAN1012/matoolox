import React, { useEffect } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Logo from './Logo';

interface OnboardingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);
    
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="onboarding-title"
            onClick={onClose}
        >
            <Card 
                className="w-full max-w-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-col items-center text-center">
                    <Logo className="h-12 w-12 text-brand-primary-500 mb-3" />
                    <h2 id="onboarding-title" className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Welcome to Matoolox!</h2>
                    <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-md">
                        Your ultimate toolkit for productivity and technical work — designed for everyone with lots to do.
                    </p>

                    {/* Visual TDT Demo */}
                    <div className="w-full mb-6 p-5 bg-gradient-to-br from-brand-primary-50 to-blue-50 dark:from-brand-primary-950 dark:to-slate-900 rounded-xl border-2 border-brand-primary-200 dark:border-brand-primary-800">
                        <h3 className="font-bold text-brand-primary-700 dark:text-brand-primary-300 mb-3">See the power of Task Division Theorem</h3>
                        <div className="flex items-center justify-center gap-3 flex-wrap">
                            <div className="px-6 py-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="text-3xl font-bold text-brand-primary-600 dark:text-brand-primary-400">120</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Overwhelming Tasks</div>
                            </div>
                            <svg className="w-8 h-8 text-brand-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                            <div className="grid grid-cols-2 gap-2">
                                {['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4'].map((phase, i) => (
                                    <div key={i} className="px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-lg border border-green-300 dark:border-green-700">
                                        <div className="text-lg font-bold text-green-700 dark:text-green-300">30</div>
                                        <div className="text-xs text-green-600 dark:text-green-400">{phase}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-3">
                            Automatically divide any number of tasks into balanced, manageable segments!
                        </p>
                    </div>

                    {/* Target Audiences */}
                    <div className="grid md:grid-cols-2 gap-4 w-full mb-6">
                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 text-left">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">💼</span>
                                <h3 className="font-semibold text-purple-700 dark:text-purple-300">For Busy Professionals</h3>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Organize overwhelming workloads with smart task division, categories (Office, Personal), and persistent storage.
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 text-left">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">🎓</span>
                                <h3 className="font-semibold text-blue-700 dark:text-blue-300">For Technical Students</h3>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Master base conversions, binary logic, full-adder simulations, and logic gates with step-by-step explanations.
                            </p>
                        </div>
                    </div>

                    {/* Feature Highlights */}
                    <div className="space-y-3 text-left w-full mb-6">
                        <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg">
                            <h3 className="font-semibold text-brand-primary-600 dark:text-brand-primary-400 flex items-center gap-2">
                                <span>📋</span> Task Manager
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                Divide large task lists automatically • Add categories (Study/Office/Personal) • Track progress with visual indicators
                            </p>
                        </div>
                         <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg">
                            <h3 className="font-semibold text-brand-primary-600 dark:text-brand-primary-400 flex items-center gap-2">
                                <span>🔢</span> Calculator Module
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                Advanced calculations • Base conversions (Binary, Hex, Octal) • Full-adder logic • Logic gate simulations
                            </p>
                        </div>
                    </div>
                    
                    <Button onClick={onClose} size="lg" className="w-full sm:w-auto">
                        Get Started →
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default OnboardingModal;
