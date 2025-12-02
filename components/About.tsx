import React from 'react';
import Card from './ui/Card';

const InfoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
);

const About: React.FC = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="text-center">
                 <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">About Matoolox</h1>
                 <p className="mt-3 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                    Engineering Simplicity, Powering Productivity.
                 </p>
            </div>
           
            <Card>
                <div className="prose prose-slate dark:prose-invert max-w-none prose-h2:text-brand-primary-600 prose-h2:dark:text-brand-primary-400 prose-p:text-slate-600 prose-p:dark:text-slate-300">
                    <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-6">
                        Welcome to Matoolox, a specialized toolkit designed by Matnum to bring clarity and efficiency to complex logical operations and task management. Our application is built on a foundation of unique theorems and methods, providing powerful, intuitive, and reliable tools for both technical professionals and everyday users.
                    </p>

                    <h2>Our Core Modules</h2>
                    
                    <div className="grid md:grid-cols-2 gap-6 not-prose my-6">
                        <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow duration-300">
                            <h3 className="text-lg font-semibold text-brand-primary-600 dark:text-brand-primary-400 mb-2">Calculator Module</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                Go beyond basic arithmetic. Our calculator offers step-by-step solutions for base conversions, simulates binary full-adder logic using the Specialized Calculation method, and provides an interactive environment for exploring fundamental logic gates.
                            </p>
                        </div>
                        <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow duration-300">
                            <h3 className="text-lg font-semibold text-brand-primary-600 dark:text-brand-primary-400 mb-2">Task Manager</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                Tackle large projects with ease. The Task Manager implements the "Task Division Theorem" to automatically and intelligently break down a large number of tasks into smaller, organized, and manageable segments, ensuring a smooth and efficient workflow.
                            </p>
                        </div>
                    </div>
                    
                    <h2>The Matnum Philosophy</h2>
                    
                    <p className="text-slate-700 dark:text-slate-300">
                        At Matnum, we believe that the best tools are not only powerful but also elegant and easy to use. The principles behind Matoolox are:
                    </p>
                    
                    <ul className="space-y-3">
                        <li className="text-slate-700 dark:text-slate-300">
                            <strong className="text-brand-primary-600 dark:text-brand-primary-400">Precision:</strong> Every calculation and process is transparent, showing detailed steps to ensure accuracy and foster understanding.
                        </li>
                        <li className="text-slate-700 dark:text-slate-300">
                            <strong className="text-brand-primary-600 dark:text-brand-primary-400">Efficiency:</strong> Our custom theorems are designed to streamline complex problems, saving you time and effort.
                        </li>
                        <li className="text-slate-700 dark:text-slate-300">
                            <strong className="text-brand-primary-600 dark:text-brand-primary-400">User-Centric Design:</strong> We prioritize a clean, responsive, and accessible interface that works flawlessly across all your devices.
                        </li>
                    </ul>
                    
                    <p className="text-slate-700 dark:text-slate-300">
                        Matoolox is built with a modern tech stack, including React, TypeScript, and Tailwind CSS, to deliver a fast, reliable, and cutting-edge user experience.
                    </p>
                    
                    <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-center font-semibold text-lg text-brand-primary-600 dark:text-brand-primary-400">
                            Thank you for using Matoolox by Matnum.
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default About;
