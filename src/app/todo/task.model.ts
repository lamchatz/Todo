export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  creationDate?: string; // ISO string from backend
}
