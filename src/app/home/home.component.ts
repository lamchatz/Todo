import { Component, TemplateRef, ViewChild } from '@angular/core';
import { TabsComponent, Tab } from '../tabs/tabs.component';
import { TodoComponent } from '../todo/todo.component';
import { ProjectComponent } from '../project/project.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TabsComponent, TodoComponent, ProjectComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  @ViewChild('tasksTemplate', { static: true }) tasksTemplate!: TemplateRef<any>;
  @ViewChild('projectsTemplate', { static: true }) projectsTemplate!: TemplateRef<any>;
  @ViewChild(ProjectComponent) projectComponent!: ProjectComponent;
  @ViewChild(TabsComponent) tabsComponent!: TabsComponent;
  @ViewChild(TodoComponent) todoComponent!: TodoComponent;

  tabs: Tab[] = [];

  ngOnInit() {
    this.tabs = [
      { key: 'tasks', label: 'Tasks', template: this.tasksTemplate },
      { key: 'projects', label: 'Projects', template: this.projectsTemplate }
    ];
  }

  onTabChange(tabKey: string) {
    if (tabKey === 'projects' && this.projectComponent) {
      this.projectComponent.fetchProjects();
    }
  }

  onProjectTotalClick(projectId: number) {
    // Switch to Tasks tab
    if (this.tabsComponent) {
      this.tabsComponent.switchToTab('tasks');
    }

    // Wait for TodoComponent to render
    setTimeout(() => {
      if (this.todoComponent) {
        this.todoComponent.searchProjectId = projectId;
        this.todoComponent.searchTasks();
      }
    });
  }

  onTaskClicked(taskId: number) {
    if (this.tabsComponent) {
      // Switch to Tasks tab
      this.tabsComponent.switchToTab('tasks');

      // Wait for TodoComponent to render
      setTimeout(() => {
        if (this.todoComponent) {
          this.todoComponent.searchTaskId = taskId;
          this.todoComponent.searchTasks();
        }
      });
    }
  }
}
