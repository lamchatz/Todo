import { Component, Input, Output, EventEmitter, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-popup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-popup.component.html',
  styleUrls: ['./task-popup.component.css']
})
export class TaskPopupComponent implements OnChanges, OnInit {
  @Input() task: Task | Partial<Task> | null = null;
  @Input() isNew: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Task>>();
  @Output() delete = new EventEmitter<number>();

  taskForm!: FormGroup;
  progressValues = Array.from({ length: 11 }, (_, i) => i * 10); // [0,10,...100]

  ngOnInit() {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['task'] && this.task) {
      this.initForm();
    }
  }

  private initForm() {
    this.taskForm = new FormGroup({
      title: new FormControl(
        this.task?.title || '',
        this.isNew ? Validators.required : []
      ),
      description: new FormControl(
        this.task?.description || '',
        Validators.required
      ),
      progress: new FormControl(this.task?.progress ?? 0)
    });

    // Disable description if task is completed
    if (!this.isNew && this.task?.completed) {
      this.taskForm.get('description')?.disable();
      this.taskForm.get('progress')?.disable();
    }
  }

  onSave() {
    if (!this.taskForm.valid) return;

    const formValue = this.taskForm.getRawValue(); // includes disabled controls

    if (!this.isNew && this.task && 'id' in this.task) {
      this.save.emit({ id: this.task.id, ...formValue });
    } else if (this.isNew) {
      this.save.emit({ ...formValue});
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
