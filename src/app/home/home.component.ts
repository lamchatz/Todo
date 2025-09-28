// src/app/home/home.component.ts
import { Component, TemplateRef, ViewChild } from '@angular/core';
import { TabsComponent, Tab } from '../tabs/tabs.component';
import { TodoComponent } from '../todo/todo.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TabsComponent, TodoComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  @ViewChild('tasksTemplate', { static: true }) tasksTemplate!: TemplateRef<any>;
  @ViewChild('projectsTemplate', { static: true }) projectsTemplate!: TemplateRef<any>;

  tabs: Tab[] = [];

  ngOnInit() {
    this.tabs = [
      { key: 'tasks', label: 'Tasks', template: this.tasksTemplate },
      { key: 'projects', label: 'Projects', template: this.projectsTemplate }
    ];
  }
}
