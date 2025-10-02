import { Component, Input, Output, EventEmitter, TemplateRef } from '@angular/core';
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
  @Output() tabChange = new EventEmitter<string>();

  activeTab: string = '';

  ngOnInit() {
    if (this.tabs.length > 0) {
      this.activeTab = this.tabs[0].key;
      this.tabChange.emit(this.activeTab);
    }
  }

  selectTab(tabKey: string) {
    this.activeTab = tabKey;
    this.tabChange.emit(tabKey);
  }

  // helper to switch tab from parent
  switchToTab(tabKey: string) {
    this.selectTab(tabKey);
  }
}
