import { Component, Input, Output, EventEmitter, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Project } from '../project.model';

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

  projectForm: FormGroup = new FormGroup({
    name: new FormControl('', this.isNew ? Validators.required : []),
    description: new FormControl('', Validators.required)
  });

  ngOnChanges(changes: SimpleChanges) {
    if (changes['project'] && this.project) {
      // Instead of recreating the FormGroup, just patch the values
      this.projectForm.patchValue({
        name: this.project.name || '',
        description: this.project.description || ''
      });

      // Disable fields if completed
//       if (!this.isNew) {
//         this.projectForm.get('description')?.disable();
//       } else {
//         this.projectForm.get('description')?.enable();
//       }
    }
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
    if (this.project && 'id' in this.project) {
      this.delete.emit(this.project.id);
    }
  }

  onClose() {
    this.close.emit();
  }
}
