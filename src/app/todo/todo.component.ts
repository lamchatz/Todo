import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Task } from '../models/task.model';
import { Display } from '../models/display.model';
import { TaskPopupComponent } from './task-popup/task-popup.component';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskPopupComponent],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent implements OnInit {
  tasks: Task[] = [];
  projects: Display[] = [];
  searchProjects: Display[] = [];
  selectedTask: Task | Partial<Task> | null = null;
  showTaskPopup: boolean = false;
  isAdding: boolean = false;
  searchTaskId: number | null = null;
  searchTitle: string = '';
  searchProjectId: number = -1;

  constructor(private readonly todoService: TodoService) {}

  ngOnInit(): void {
    this.fetchTasks();
    this.loadProjects();
  }

  get incompleteTasks(): Task[] {
    return this.tasks.filter(t => !t.completed);
  }

  get completedTasks(): Task[] {
    return this.tasks.filter(t => t.completed);
  }

  fetchTasks(): void {
    this.todoService.getTasks().subscribe((data: Task[]) => {
      this.tasks = data;
    });
  }

  toggleTask(task: Task): void {
    this.todoService.toggleTask(task.id).subscribe(() => {
      this.fetchTasks();
    });
  }

  openTask(task: Task) {
    this.isAdding = false;
    this.selectedTask = task;
    this.showTaskPopup = true;
  }

  openAddTask() {
    this.isAdding = true;
    this.selectedTask = {};
    this.showTaskPopup = true;
  }

  closePopup() {
    this.showTaskPopup = false;
    this.selectedTask = null;
  }

  saveTask(task: Partial<Task>) {
    this.todoService.saveTask(task).subscribe((savedTask: Task) => {
      this.fetchTasks();
      this.closePopup();
    });
  }


  deleteTask(id: number) {
    this.todoService.deleteTask(id).subscribe(() => {
      this.tasks = this.tasks.filter(t => t.id !== id);
      this.closePopup();
    });
  }

  loadProjects() {
    this.todoService.loadProjects().subscribe((data: Display[]) => {
          this.searchProjects = data;
          this.projects = data;
          this.projects.unshift({id: -1, name: 'No Project'});

          // Filter out "No Project" for search form
          this.searchProjects = this.projects.filter(p => p.id !== -1);
    });
  }

  searchTasks(): void {
    const projectId = this.searchProjectId === -1 ? null : this.searchProjectId;
    this.todoService.searchTasksBy(this.searchTaskId, this.searchTitle, projectId).subscribe((data: Task[]) => {
      this.tasks = data;
    });
  }

  resetSearch(): void {
    this.searchTaskId = null;
    this.searchTitle = '';
    this.searchProjectId = -1;
    this.fetchTasks();
  }

  validateTaskId() {
    if (this.searchTaskId != null && this.searchTaskId < 1) {
      this.searchTaskId = 1;
    }
  }

}
