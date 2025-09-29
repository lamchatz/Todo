import { Task } from './task.model';

export interface Project {
  id: number;
  name: string;
  description?: string;
  tasks: Task[];
  completed: number;
  incompleted: number;
  total: number;
}
