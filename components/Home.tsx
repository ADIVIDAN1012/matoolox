import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { AppView } from '../types';

interface HomeProps {
    setActiveView: (view: AppView) => void;
}

const CalculatorIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><circle cx="12" cy="12" r="1"></circle><line x1="8" y1="16" x2="16" y2="16"></line></svg>
);

const TaskListIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
);


const Home: React.FC<HomeProps> = ({ setActiveView }) => {
    return (
        <div className="space-y-10">
            <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl animate-slide-in-up" style={{ animationFillMode: 'backwards', animationDelay: '100ms' }}>Welcome to Matoolox</h1>
                
                <div className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-mono">
                    <div className="inline-block">
                        <p className="overflow-hidden whitespace-nowrap border-r-4 border-r-slate-600 dark:border-r-slate-300 animate-typing">
                            Your everyday logic & task buddy.
                        </p>
                    </div>
                </div>

                <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto animate-slide-in-up" style={{ animationFillMode: 'backwards', animationDelay: '3200ms' }}>
                    Smart logic tools for techies, and a structured task manager for everyone with lots of work.
                </p>
            </div>
            
            {/* Productivity Tools Section */}
            <div className="animate-slide-in-up" style={{ animationFillMode: 'backwards', animationDelay: '3400ms' }}>
                <div className="flex items-center gap-2 mb-4">
                    <div className="h-1 w-12 bg-gradient-to-r from-brand-primary-500 to-brand-primary-600 rounded-full"></div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Productivity Tools</h2>
                    <span className="text-sm px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full">For Everyone</span>
                </div>
                
                <Card className="flex flex-col lg:flex-row items-center p-8 hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
                    <div className="flex-shrink-0 mb-6 lg:mb-0 lg:mr-8">
                        <div className="p-6 bg-gradient-to-br from-brand-primary-100 to-brand-primary-200 dark:from-brand-primary-900 dark:to-brand-primary-800 rounded-2xl">
                            <TaskListIcon className="w-16 h-16 text-brand-primary-600 dark:text-brand-primary-300"/>
                        </div>
                    </div>
                    <div className="flex-grow text-center lg:text-left">
                        <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-2">Task Manager</h3>
                        <p className="text-sm italic text-brand-primary-600 dark:text-brand-primary-400 mb-3">Built for managing large workloads for students, teams, and busy professionals</p>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                            <strong className="text-brand-primary-600 dark:text-brand-primary-400">Overwhelmed by 100+ tasks?</strong> Our Task Division Theorem automatically breaks them into manageable segments. 
                            Add categories (Study, Office, Personal), track progress, and never lose your work with automatic saving.
                        </p>
                        <ul className="text-sm text-slate-500 dark:text-slate-400 space-y-1 mb-6">
                            <li>✓ Smart task division algorithm</li>
                            <li>✓ Categories & progress tracking</li>
                            <li>✓ Auto-save with localStorage</li>
                            <li>✓ Edit task names on the fly</li>
                        </ul>
                        <Button onClick={() => setActiveView('taskManager')} size="lg">
                            Open Task Manager
                        </Button>
                    </div>
                </Card>
            </div>

            {/* Student Tools Section */}
            <div className="animate-slide-in-up" style={{ animationFillMode: 'backwards', animationDelay: '3550ms' }}>
                <div className="flex items-center gap-2 mb-4">
                    <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Student Tools</h2>
                    <span className="text-sm px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">For CS/IT Students</span>
                </div>
                
                <Card className="flex flex-col lg:flex-row items-center p-8 hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
                    <div className="flex-shrink-0 mb-6 lg:mb-0 lg:mr-8">
                        <div className="p-6 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-2xl">
                            <CalculatorIcon className="w-16 h-16 text-blue-600 dark:text-blue-300"/>
                        </div>
                    </div>
                    <div className="flex-grow text-center lg:text-left">
                        <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-2">Calculator Module</h3>
                        <p className="text-sm italic text-blue-600 dark:text-blue-400 mb-3">Perfect for CS/IT, electronics, and engineering students</p>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                            Master <strong className="text-blue-600 dark:text-blue-400">binary conversions, logic gates, and full-adder circuits</strong> with step-by-step explanations. 
                            Ideal for students learning digital logic and computer architecture.
                        </p>
                        <ul className="text-sm text-slate-500 dark:text-slate-400 space-y-1 mb-6">
                            <li>✓ Base conversions (Binary, Hex, Octal, Decimal)</li>
                            <li>✓ Full-adder logic simulation</li>
                            <li>✓ Logic gate truth tables</li>
                            <li>✓ Step-by-step solutions</li>
                        </ul>
                        <Button onClick={() => setActiveView('calculator')} size="lg" variant="secondary">
                            Launch Calculator
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Home;