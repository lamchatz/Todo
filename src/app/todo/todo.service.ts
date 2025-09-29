import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task.model';
import { DisplayProject } from './displayProject.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private readonly apiUrl = 'http://localhost:9090/api/todos';

  constructor(private readonly http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/getAllTasks`);
  }

  saveTask(task: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(`${this.apiUrl}/saveTask`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteTask/${id}`);
  }

  toggleTask(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/toggleTask/${id}`, null);
  }

  loadProjects(): Observable<DisplayProject[]> {
    return this.http.get<DisplayProject[]>(`${this.apiUrl}/loadProjects`);
  }

}
