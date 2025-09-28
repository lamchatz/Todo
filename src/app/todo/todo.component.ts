import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Task } from './task.model';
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
  selectedTask: Task | Partial<Task> | null = null;
  showTaskPopup: boolean = false;
  isAdding: boolean = false;

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  // Getters for incomplete/completed tasks
  get incompleteTasks(): Task[] {
    return this.tasks.filter(t => !t.completed);
  }

  get completedTasks(): Task[] {
    return this.tasks.filter(t => t.completed);
  }

  // Fetch all tasks from backend
  fetchTasks(): void {
    this.todoService.getTasks().subscribe((data: Task[]) => {
      this.tasks = data;
    });
  }

  // Toggle task completion
  toggleTask(task: Task): void {
    const updated: Task = { ...task, completed: !task.completed };
    this.todoService.updateTask(updated).subscribe(res => {
      task.completed = res.completed;
    });
  }

  // Open popup in view/edit mode
  openTask(task: Task) {
    this.isAdding = false;
    this.selectedTask = task;
    this.showTaskPopup = true;
  }

  // Open popup in add mode
  openAddTask() {
    this.isAdding = true;
    this.selectedTask = {};
    this.showTaskPopup = true;
  }

  // Close popup
  closePopup() {
    this.showTaskPopup = false;
    this.selectedTask = null;
  }

  // Save a task (new or edited description)
  saveTask(task: Partial<Task>) {
    if ('id' in task) {
      // Editing existing task
      const existing = this.tasks.find(t => t.id === task.id);
      if (existing) {
        const updated: Task = { ...existing, description: task.description! };
        this.todoService.updateTask(updated).subscribe(res => {
          existing.description = res.description;
          this.closePopup();
        });
      }
    } else {
      // Adding new task
      this.todoService.addTask(task).subscribe(t => {
        this.tasks.push(t);
        this.closePopup();
      });
    }
  }

  // Delete a task
  deleteTask(id: number) {
    this.todoService.deleteTask(id).subscribe(() => {
      this.tasks = this.tasks.filter(t => t.id !== id);
      this.closePopup();
    });
  }
}
