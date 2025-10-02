import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-popup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './project-popup.component.html',
  styleUrls: ['./project-popup.component.css']
})
export class ProjectPopupComponent implements OnChanges {
  @Input() project: Project | Partial<Project> | null = null;
  @Input() isNew: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Project>>();
  @Output() delete = new EventEmitter<number>();
  @Output() taskClick = new EventEmitter<number>(); // emits task ID

  projectForm: FormGroup = new FormGroup({
    name: new FormControl('', this.isNew ? Validators.required : []),
    description: new FormControl('', Validators.required)
  });

  ngOnChanges(changes: SimpleChanges) {
    if (changes['project'] && this.project) {
      this.projectForm.patchValue({
        name: this.project.name || '',
        description: this.project.description || ''
      });
    }
  }

  get progress(): number | null {
    if (!this.project || !Array.isArray(this.project.tasks) || this.project.tasks.length === 0) {
      return null;
    }
    const total = this.project.tasks.length;
    const completed = this.project.tasks.filter(t => t.completed).length;
    return Math.round((completed / total) * 100);
  }

  onSave() {
    if (!this.projectForm.valid) return;

    const formValue = this.projectForm.getRawValue();

    if (!this.isNew && this.project && 'id' in this.project) {
      this.save.emit({ id: this.project.id, ...formValue });
    } else if (this.isNew) {
      this.save.emit({ ...formValue });
    }
  }

  onDelete() {
    if (!this.project || !('id' in this.project)) return;

    const hasTasks = Array.isArray(this.project.tasks) && this.project.tasks.length > 0;

    if (!hasTasks || confirm("Deleting this project will delete all its tasks.\nAre you sure you want to proceed?")) {
      this.delete.emit(this.project.id);
    }
  }

  onClose() {
    this.close.emit();
  }

  handleTaskClick(taskId: number) {
    this.taskClick.emit(taskId);
  }
}
