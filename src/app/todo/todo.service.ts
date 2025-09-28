import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task.model';


@Injectable({
  providedIn: 'root'   // <-- tells Angular how to inject it
})
export class TodoService {
  private apiUrl = 'http://localhost:9090/api/todos'; // adjust URL to your Spring Boot backend

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

 addTask(task: Partial<Task>): Observable<Task> {
   return this.http.post<Task>(this.apiUrl, task);
 }

  updateTask(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
