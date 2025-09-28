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
  @Input() isNew: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Task>>();
  @Output() delete = new EventEmitter<number>();

  description: string = '';

  ngOnChanges() {
    if (this.task) {
      this.description = this.task.description || '';
    }
  }

  onSave() {
    if (!this.task) return;

    if (!this.isNew && 'id' in this.task) {
      this.save.emit({ id: this.task.id, description: this.description });
    } else if (this.isNew) {
      this.save.emit({ title: (this.task as Partial<Task>).title, description: this.description, completed: false });
    }
  }

  onDelete() {
    if (this.task && 'id' in this.task) {
      this.delete.emit(this.task.id);
    }
  }

  onClose() {
    this.close.emit();
  }
}
