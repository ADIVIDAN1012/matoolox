export type Theme = 'light' | 'dark';

export type AppView = 'home' | 'calculator' | 'taskManager' | 'about';

export type CalculatorMode = 'baseConversion' | 'diffularry' | 'compulical';

export type TaskCategory = 'Study' | 'Office' | 'Personal' | 'None';

export interface TaskSegment {
  label: string;
  count: number;
}

export interface Task {
  id: number;
  text: string;
  isCompleted: boolean;
  segmentIndex: number;
  category?: TaskCategory;
  deadline?: string;
  createdAt?: number;
}