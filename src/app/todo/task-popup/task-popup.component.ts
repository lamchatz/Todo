import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Task } from '../task.model';
import { DisplayProject } from '../displayProject.model';

@Component({
  selector: 'app-task-popup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-popup.component.html',
  styleUrls: ['./task-popup.component.css']
})
export class TaskPopupComponent implements OnChanges {
  @Input() task: Task | Partial<Task> | null = null;
  @Input() projects: DisplayProject[] | null = null;
  @Input() isNew: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Task>>();
  @Output() delete = new EventEmitter<number>();

  taskForm: FormGroup = new FormGroup({
    title: new FormControl('', this.isNew ? Validators.required : []),
    description: new FormControl('', Validators.required),
    progress: new FormControl(0),
    project: new FormControl('')
  });

  progressValues = Array.from({ length: 11 }, (_, i) => i * 10);

  ngOnChanges(changes: SimpleChanges) {
    if (changes['task'] && this.task) {
      // Instead of recreating the FormGroup, just patch the values
      this.taskForm.patchValue({
        title: this.task.title || '',
        description: this.task.description || '',
        progress: this.task.progress ?? 0,
        project: this.task.project || -1
      });

      // Disable fields if completed
      if (!this.isNew && this.task.completed) {
        this.taskForm.get('description')?.disable();
        this.taskForm.get('progress')?.disable();
        this.taskForm.get('project')?.disable();
      } else {
        this.taskForm.get('description')?.enable();
        this.taskForm.get('progress')?.enable();
        this.taskForm.get('project')?.enable();
      }
    }
  }

  onSave() {
    if (!this.taskForm.valid) return;

    const formValue = this.taskForm.getRawValue();
    console.log(formValue);
    if (!this.isNew && this.task && 'id' in this.task) {
      this.save.emit({ id: this.task.id, ...formValue });
    } else if (this.isNew) {
      this.save.emit({ ...formValue });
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
