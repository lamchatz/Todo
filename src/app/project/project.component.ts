import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from './project.service';
import { Project } from '../models/project.model';
import { ProjectPopupComponent } from './project-popup/project-popup.component';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule, FormsModule, ProjectPopupComponent],
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent implements OnInit {
  projects: Project[] = [];
  selectedProject: Project | Partial<Project> | null = null;
  showProjectPopup: boolean = false;
  isAdding: boolean = false;
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  @Output() totalClick = new EventEmitter<number>();
  @Output() taskClick = new EventEmitter<number>();


  constructor(private readonly projectService: ProjectService) {}

  ngOnInit(): void {
    this.fetchProjects();
  }

  fetchProjects(): void {
    this.projectService.getProjects().subscribe((data: Project[]) => {
      this.projects = data;
    });
  }

  openProject(project: Project) {
    this.isAdding = false;
    this.selectedProject = project;
    this.showProjectPopup = true;
  }

  openAddProject() {
    this.isAdding = true;
    this.selectedProject = {};
    this.showProjectPopup = true;
  }

  closePopup() {
    this.showProjectPopup = false;
    this.selectedProject = null;
  }

  saveProject(project: Partial<Project>) {
    this.projectService.saveProject(project).subscribe(() => {
      this.fetchProjects();
      this.closePopup();
    });
  }

  deleteProject(id: number) {
    this.projectService.deleteProject(id).subscribe(() => {
      this.projects = this.projects.filter(t => t.id !== id);
      this.closePopup();
    });
  }

  sortData(column: keyof Project) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.projects.sort((a, b) => {
      const valA = a[column];
      const valB = b[column];

      if (valA == null || valB == null) return 0;
      if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  onTotalClick(project: Project) {
    this.totalClick.emit(project.id);
  }

  onTaskClick(taskId: number) {
    this.taskClick.emit(taskId); // bubble up to HomeComponent
  }

}
