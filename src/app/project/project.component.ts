import { Component, OnInit } from '@angular/core';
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
    this.projectService.saveProject(project).subscribe((savedProject: Project) => {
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
}
