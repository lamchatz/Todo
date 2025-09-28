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
    const updated: Task = { ...task, completed: !task.completed };
    this.todoService.updateTask(updated).subscribe(res => {
      task.completed = res.completed;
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
    if ('id' in task) {
      const existing = this.tasks.find(t => t.id === task.id);
      if (existing) {
        const updated: Task = { ...existing, description: task.description! };
        this.todoService.updateTask(updated).subscribe(res => {
          existing.description = res.description;
          this.closePopup();
        });
      }
    } else {
      this.todoService.addTask(task).subscribe(t => {
        this.tasks.push(t);
        this.closePopup();
      });
    }
  }

  deleteTask(id: number) {
    this.todoService.deleteTask(id).subscribe(() => {
      this.tasks = this.tasks.filter(t => t.id !== id);
      this.closePopup();
    });
  }
}
