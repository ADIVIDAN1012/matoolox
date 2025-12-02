
import React, { useState, useCallback, useEffect } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import { TaskSegment, Task, TaskCategory } from '../types';
import { analytics } from '../services/analytics';

interface DivisionStep {
    title: string;
    description: string;
}

interface DivisionPlan {
    steps: DivisionStep[];
    segments: TaskSegment[];
}

const STORAGE_KEY = 'matoolox-tasks-v1';
const SEGMENTS_KEY = 'matoolox-segments-v1';
const PLAN_KEY = 'matoolox-plan-v1';

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M3 6h18"></path>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        <line x1="10" y1="11" x2="10" y2="17"></line>
        <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m6 9 6 6 6-6"></path>
    </svg>
);

const EditIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
);

const FulcrumMethodDescription: React.FC = () => {
    const TableRow: React.FC<{ cells: React.ReactNode[], isHeader?: boolean }> = ({ cells, isHeader = false }) => (
        <div className={`grid grid-cols-3 items-center p-2 text-sm ${isHeader ? 'font-semibold bg-slate-100 dark:bg-slate-900/50' : ''} border-t border-slate-200 dark:border-slate-700`}>
            {cells.map((cell, i) => <div key={i}>{cell}</div>)}
        </div>
    );

    return (
        <div className="space-y-4 text-slate-700 dark:text-slate-300">
            <h3 className="text-lg font-semibold text-brand-primary-500 dark:text-brand-primary-400">The Fulcrum Method ⚖️</h3>
            <p>The <strong>Fulcrum Method</strong> uses a recursive decomposition strategy to break down workloads into balanced, symmetrical segments.</p>
            
            <hr className="border-slate-200 dark:border-slate-700" />
            
            <h4 className="text-base font-semibold">I. Even Workloads: Binary Split</h4>
            <p>If the number of tasks (n) is <strong>Even</strong>, the workload is split into two equal halves. This process repeats recursively until odd-numbered blocks are reached.</p>
            <div className="p-4 bg-slate-100/70 dark:bg-slate-800/50 rounded-lg">
                 <p className="font-mono text-sm">Rule: n (Even) → n/2 + n/2</p>
                 <p className="text-sm mt-1">Example: <strong>10</strong> → <strong>5</strong> + <strong>5</strong></p>
            </div>

            <h4 className="text-base font-semibold">II. Odd Workloads: Fulcrum Center</h4>
            <p>If the number of tasks (n) is <strong>Odd</strong>, the workload is split symmetrically around a single central task (the Fulcrum).</p>
             <div className="p-4 bg-slate-100/70 dark:bg-slate-800/50 rounded-lg">
                 <p className="font-mono text-sm">Rule: n (Odd) → Block(k), Fulcrum(1), Block(k) <span className="text-xs text-slate-500">(where k = floor(n/2))</span></p>
                 <p className="text-sm mt-1">Example: <strong>5</strong> → <strong>2</strong>, <strong>1</strong>, <strong>2</strong></p>
            </div>
            
            <hr className="border-slate-200 dark:border-slate-700" />
             <p className="text-sm italic">
                Combined Workflow Example (n=10): <br/>
                1. 10 → 5 + 5 <br/>
                2. 5 → 2, 1, 2 <br/>
                3. Result: (2, 1, 2) + (2, 1, 2)
            </p>
        </div>
    );
};

const CATEGORY_COLORS: Record<TaskCategory, string> = {
    'Study': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    'Office': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    'Personal': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    'None': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
};

const TaskManager: React.FC = () => {
    const [taskCount, setTaskCount] = useState<string>('');
    const [divisionPlan, setDivisionPlan] = useState<DivisionPlan | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [expandedSegments, setExpandedSegments] = useState<Set<number>>(new Set());
    const [error, setError] = useState<string>('');
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [editingText, setEditingText] = useState<string>('');
    const [filterCategory, setFilterCategory] = useState<TaskCategory | 'All'>('All');

    // Load saved data on mount
    useEffect(() => {
        try {
            const savedTasks = localStorage.getItem(STORAGE_KEY);
            const savedPlan = localStorage.getItem(PLAN_KEY);
            
            if (savedTasks) {
                const parsedTasks = JSON.parse(savedTasks);
                setTasks(parsedTasks);
            }
            
            if (savedPlan) {
                const parsedPlan = JSON.parse(savedPlan);
                setDivisionPlan(parsedPlan);
            }
        } catch (e) {
            console.error('Failed to load saved tasks', e);
        }
    }, []);

    // Save tasks whenever they change
    useEffect(() => {
        if (tasks.length > 0) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
            } catch (e) {
                console.error('Failed to save tasks', e);
            }
        }
    }, [tasks]);

    // Save plan whenever it changes
    useEffect(() => {
        if (divisionPlan) {
            try {
                localStorage.setItem(PLAN_KEY, JSON.stringify(divisionPlan));
            } catch (e) {
                console.error('Failed to save plan', e);
            }
        }
    }, [divisionPlan]);

    const handleDivide = useCallback(() => {
        setError('');
        setDivisionPlan(null);
        setTasks([]);
        setExpandedSegments(new Set());
        
        if (!taskCount) {
            setError('Please enter the total number of tasks.');
            return;
        }

        const n = parseInt(taskCount, 10);

        if (isNaN(n) || n <= 0) {
            setError('Please enter a positive number of tasks.');
            analytics.reportError(new Error('Invalid task count input'), { taskCount });
            return;
        }

        try {
            const newSteps: DivisionStep[] = [];
            
            // Recursive generation based on "10=5+5 and 5=2,1,2" logic
            const generateSegments = (num: number): TaskSegment[] => {
                if (num === 0) return [];
                if (num % 2 !== 0) {
                    // Odd: Apply Fulcrum Split
                    const k = Math.floor(num / 2);
                    const segs: TaskSegment[] = [];
                    if (k > 0) segs.push({ label: 'Block', count: k });
                    segs.push({ label: 'Fulcrum', count: 1 });
                    if (k > 0) segs.push({ label: 'Block', count: k });
                    return segs;
                } else {
                    // Even: Apply Binary Split
                    const half = num / 2;
                    const sub = generateSegments(half);
                    return [...sub, ...sub];
                }
            };

            // Generate steps for user explanation
            let current = n;
            let depth = 0;
            if (current % 2 === 0) {
                while (current % 2 === 0 && current > 0) {
                    newSteps.push({
                        title: `Step ${depth + 1}: Binary Split (Even)`, 
                        description: `${current} is even. Splitting into ${current/2} + ${current/2}.`
                    });
                    current = current / 2;
                    depth++;
                }
            }
            
            // Now current is the base Odd number (or 0)
            if (current > 0) {
                const k = Math.floor(current / 2);
                newSteps.push({
                    title: `Base Pattern: Fulcrum Split (Odd)`,
                    description: `${current} is odd. Splitting into ${k > 0 ? `${k}, ` : ''}1${k > 0 ? `, ${k}` : ''}.`
                });
            }

            const totalPatterns = Math.pow(2, depth);
            if (depth > 0) {
                newSteps.push({
                    title: 'Assembly',
                    description: `The base pattern is repeated ${totalPatterns} times to structure all ${n} tasks.`
                });
            }

            const newSegments = generateSegments(n);
            const plan: DivisionPlan = { steps: newSteps, segments: newSegments };
            
            setDivisionPlan(plan);

            let taskList: Task[] = [];
            let taskIdCounter = 1;
            newSegments.forEach((segment, segmentIndex) => {
                for(let i = 0; i < segment.count; i++) {
                    taskList.push({
                        id: taskIdCounter,
                        text: `Task ${taskIdCounter}`,
                        isCompleted: false,
                        segmentIndex: segmentIndex,
                        category: 'None',
                        createdAt: Date.now()
                    });
                    taskIdCounter++;
                }
            });
            setTasks(taskList);
            analytics.trackEvent('Tasks Divided (Fulcrum v2)', { count: n, segments: newSegments.length });
        } catch(e) {
            const err = e as Error;
            setError('An unexpected error occurred while dividing tasks.');
            analytics.reportError(err, { context: 'Task Division (Fulcrum)' });
        }
    }, [taskCount]);
    
    const handleToggleTask = (id: number) => {
        let wasCompleted: boolean | undefined;
        setTasks(currentTasks => 
            currentTasks.map(task => {
                if (task.id === id) {
                    wasCompleted = task.isCompleted;
                    return { ...task, isCompleted: !task.isCompleted };
                }
                return task;
            })
        );
        analytics.trackEvent('Task Toggled', { taskId: id, completed: !wasCompleted });
    };

    const handleDeleteTask = (id: number) => {
        setTasks(currentTasks => currentTasks.filter(task => task.id !== id));
        analytics.trackEvent('Task Deleted', { taskId: id });
    };

    const handleEditTask = (id: number, currentText: string) => {
        setEditingTaskId(id);
        setEditingText(currentText);
    };

    const handleSaveEdit = (id: number) => {
        if (editingText.trim()) {
            setTasks(currentTasks =>
                currentTasks.map(task =>
                    task.id === id ? { ...task, text: editingText.trim() } : task
                )
            );
        }
        setEditingTaskId(null);
        setEditingText('');
    };

    const handleCategoryChange = (id: number, category: TaskCategory) => {
        setTasks(currentTasks =>
            currentTasks.map(task =>
                task.id === id ? { ...task, category } : task
            )
        );
    };

    const handleClearAll = () => {
        if (confirm('Are you sure you want to clear all tasks? This cannot be undone.')) {
            setTasks([]);
            setDivisionPlan(null);
            setTaskCount('');
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(PLAN_KEY);
            analytics.trackEvent('Tasks Cleared', {});
        }
    };
    
    const toggleSegment = (segmentIndex: number) => {
        setExpandedSegments(prev => {
            const newSet = new Set(prev);
            if (newSet.has(segmentIndex)) {
                newSet.delete(segmentIndex);
            } else {
                newSet.add(segmentIndex);
            }
            return newSet;
        });
    };

    const filteredTasks = filterCategory === 'All' 
        ? tasks 
        : tasks.filter(t => t.category === filterCategory);

    const completedCount = tasks.filter(t => t.isCompleted).length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Task Manager Module</h1>
                {tasks.length > 0 && (
                    <Button variant="ghost" onClick={handleClearAll} className="text-red-600 hover:text-red-700 dark:text-red-400">
                        Clear All
                    </Button>
                )}
            </div>

            {tasks.length > 0 && (
                <Card className="bg-gradient-to-br from-brand-primary-50 to-brand-primary-100 dark:from-brand-primary-950 dark:to-slate-900 border-brand-primary-200 dark:border-brand-primary-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-brand-primary-700 dark:text-brand-primary-300">Progress</p>
                            <p className="text-2xl font-bold text-brand-primary-900 dark:text-brand-primary-100">
                                {completedCount} / {tasks.length} Complete
                            </p>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-bold text-brand-primary-600 dark:text-brand-primary-400">
                                {tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0}%
                            </div>
                        </div>
                    </div>
                    <div className="mt-3 h-3 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-gradient-to-r from-brand-primary-500 to-brand-primary-600 transition-all duration-500"
                            style={{ width: `${tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0}%` }}
                        />
                    </div>
                </Card>
            )}
            
            <Card>
                <FulcrumMethodDescription />
                <div className="flex items-start gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <Input 
                        label="Total Number of Tasks" 
                        type="number" 
                        value={taskCount} 
                        onChange={(e) => setTaskCount(e.target.value)}
                        className="flex-grow"
                        placeholder="e.g., 10"
                        error={error}
                    />
                    <Button onClick={handleDivide} className="flex-shrink-0 self-end">Divide Tasks</Button>
                </div>
            </Card>

            {divisionPlan && (
                <div className="space-y-6 animate-fade-in">
                    <Card>
                        <h4 className="text-xl font-semibold mb-3">Division Plan Walkthrough</h4>
                        <div className="space-y-3">
                        {divisionPlan.steps.map((step, index) => (
                            <div key={index} className="p-3 bg-slate-100 dark:bg-slate-800/70 rounded-lg">
                                <h5 className="font-semibold text-brand-primary-600 dark:text-brand-primary-400">{step.title}</h5>
                                <p className="text-sm text-slate-600 dark:text-slate-300">{step.description}</p>
                            </div>
                        ))}
                        </div>
                    </Card>
                    
                    {divisionPlan.segments.length > 0 && (
                        <Card>
                            <h4 className="text-xl font-semibold mb-3">
                                Final Segments
                            </h4>
                            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                                <p className="mb-4">
                                    Total tasks <span className="font-bold">{taskCount}</span> divided into <span className="font-bold">{divisionPlan.segments.length}</span> segments:
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {divisionPlan.segments.map((segment, index) => (
                                        <div key={index} className="p-3 bg-brand-primary-100 dark:bg-brand-primary-900/50 rounded-md text-center">
                                            <p className="font-semibold text-brand-primary-800 dark:text-brand-primary-200">{segment.label}</p>
                                            <p className="text-2xl font-bold text-brand-primary-600 dark:text-brand-primary-300">{segment.count}</p>
                                            <p className="text-xs text-brand-primary-500 dark:text-brand-primary-400">tasks</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {tasks.length > 0 && divisionPlan && (
                 <Card className="animate-fade-in">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Task List</h3>
                        <div className="flex items-center gap-2">
                            <label className="text-sm text-slate-600 dark:text-slate-400">Filter:</label>
                            <select 
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value as TaskCategory | 'All')}
                                className="px-3 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                            >
                                <option value="All">All</option>
                                <option value="Study">Study</option>
                                <option value="Office">Office</option>
                                <option value="Personal">Personal</option>
                                <option value="None">Uncategorized</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {divisionPlan.segments.map((segment, index) => {
                            const segmentTasks = filteredTasks.filter(t => t.segmentIndex === index);
                            const completedTasks = segmentTasks.filter(t => t.isCompleted).length;
                            const isOpen = expandedSegments.has(index) || segmentTasks.length < 10;

                            if (segmentTasks.length === 0) return null;

                            return (
                                <div key={index} className="bg-slate-100 dark:bg-slate-800/70 rounded-lg overflow-hidden">
                                    <button onClick={() => toggleSegment(index)} className="w-full flex justify-between items-center p-4 text-left">
                                        <div className="flex-grow">
                                            <h4 className="font-semibold text-brand-primary-700 dark:text-brand-primary-300">{segment.label}</h4>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{completedTasks} of {segmentTasks.length} tasks complete</p>
                                        </div>
                                        <ChevronDownIcon className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[2000px]' : 'max-h-0'}`}>
                                        <div className="border-t border-slate-200 dark:border-slate-700 p-4">
                                            <ul className="space-y-2">
                                                {segmentTasks.map(task => (
                                                    <li key={task.id} className="flex items-center justify-between bg-white dark:bg-slate-800 p-3 rounded-md animate-slide-in-up gap-3">
                                                        <div className="flex items-center gap-3 flex-grow min-w-0">
                                                            <input 
                                                                type="checkbox"
                                                                checked={task.isCompleted}
                                                                onChange={() => handleToggleTask(task.id)}
                                                                className="h-5 w-5 rounded border-gray-300 text-brand-primary-600 focus:ring-brand-primary-500 flex-shrink-0"
                                                                aria-labelledby={`task-label-${task.id}`}
                                                            />
                                                            {editingTaskId === task.id ? (
                                                                <input
                                                                    type="text"
                                                                    value={editingText}
                                                                    onChange={(e) => setEditingText(e.target.value)}
                                                                    onBlur={() => handleSaveEdit(task.id)}
                                                                    onKeyDown={(e) => {
                                                                        if (e.key === 'Enter') handleSaveEdit(task.id);
                                                                        if (e.key === 'Escape') { setEditingTaskId(null); setEditingText(''); }
                                                                    }}
                                                                    autoFocus
                                                                    className="flex-grow px-2 py-1 border border-brand-primary-300 rounded dark:bg-slate-700 dark:border-brand-primary-600 dark:text-slate-200"
                                                                />
                                                            ) : (
                                                                <div className="flex items-center gap-2 flex-grow min-w-0">
                                                                    <span 
                                                                        id={`task-label-${task.id}`} 
                                                                        className={`flex-grow truncate ${task.isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}
                                                                    >
                                                                        {task.text}
                                                                    </span>
                                                                    <button 
                                                                        onClick={() => handleEditTask(task.id, task.text)}
                                                                        className="text-slate-400 hover:text-brand-primary-600 dark:hover:text-brand-primary-400 flex-shrink-0"
                                                                        aria-label="Edit task"
                                                                    >
                                                                        <EditIcon />
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-2 flex-shrink-0">
                                                            <select
                                                                value={task.category || 'None'}
                                                                onChange={(e) => handleCategoryChange(task.id, e.target.value as TaskCategory)}
                                                                className={`px-2 py-1 text-xs rounded-full border-0 ${CATEGORY_COLORS[task.category || 'None']}`}
                                                            >
                                                                <option value="None">None</option>
                                                                <option value="Study">Study</option>
                                                                <option value="Office">Office</option>
                                                                <option value="Personal">Personal</option>
                                                            </select>
                                                            <Button variant="ghost" size="sm" onClick={() => handleDeleteTask(task.id)} aria-label={`Delete ${task.text}`} className="w-9 h-9 flex-shrink-0">
                                                                <TrashIcon className="text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400" />
                                                            </Button>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                 </Card>
            )}
        </div>
    );
};

export default TaskManager;
