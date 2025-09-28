export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  creationDate?: string;
  lastUpdatedDate?: string;
  completedDate?: string;
  progress?: number;
  project?: string;
}
