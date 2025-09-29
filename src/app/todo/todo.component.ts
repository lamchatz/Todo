import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Task } from './task.model';
import { DisplayProject } from './displayProject.model';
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
  projects: DisplayProject[] = [];
  selectedTask: Task | Partial<Task> | null = null;
  showTaskPopup: boolean = false;
  isAdding: boolean = false;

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
    this.todoService.loadProjects().subscribe((data: DisplayProject[]) => {
          this.projects = data;
          this.projects.unshift({id: -1, name: 'No Project'});
    });
  }
}
