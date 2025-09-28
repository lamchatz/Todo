import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-popup.component.html',
  styleUrls: ['./task-popup.component.css']
})
export class TaskPopupComponent {
  @Input() task: Task | Partial<Task> | null = null;
  @Input() isNew: boolean = false; // true when adding a new task
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Task>>();

  title: string = '';
  description: string = '';

  ngOnChanges() {
    if (this.task) {
      this.title = this.task.title || '';
      this.description = this.task.description || '';
    }
  }

  onSave() {
    if (!this.title.trim()) return;
    this.save.emit({
      title: this.title.trim(),
      description: this.description.trim(),
      completed: this.task && 'completed' in this.task ? this.task.completed : false
    });
  }

  onClose() {
    this.close.emit();
  }
}
