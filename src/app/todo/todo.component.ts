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

  // Open the popup in view mode
  openTask(task: Task) {
    this.isAdding = false;
    this.selectedTask = task;
    this.showTaskPopup = true;
  }

  // Open the popup in add mode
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

  // Save a new task from the popup form
  saveTask(task: Partial<Task>) {
    this.todoService.addTask(task).subscribe(t => {
      this.tasks.push(t);
      this.closePopup();
    });
  }
}
