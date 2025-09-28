// src/app/tabs/tabs.component.ts
import { Component, Input, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Tab {
  key: string;
  label: string;
  template: TemplateRef<any>;
}

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.css']
})
export class TabsComponent {
  @Input() tabs: Tab[] = [];
  activeTab: string = '';

  ngOnInit() {
    if (this.tabs.length > 0) {
      this.activeTab = this.tabs[0].key;
    }
  }

  selectTab(tabKey: string) {
    this.activeTab = tabKey;
  }
}
