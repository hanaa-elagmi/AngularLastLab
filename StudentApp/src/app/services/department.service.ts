import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Department } from '../models/department.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = "https://localhost:7237/api/Departments";

  // the JWT here manually
  private token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFseWFhLmNvbSIsInBob25lIjoiMDEwOTA1NzUxOTQiLCJleHAiOjE3NjMzNjUyNjR9.q_FamhK6OH4D56f_iYjnPNA33_aDSrDZfnzsUGtWBX8";

  private get headers() {
    return new HttpHeaders({
      Authorization: `Bearer ${this.token}`
    });
  }

  constructor(private http: HttpClient) {}

  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(this.apiUrl, { headers: this.headers });
  }

  getById(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }

  create(dep: Department): Observable<Department> {
    return this.http.post<Department>(this.apiUrl, dep, { headers: this.headers });
  }

  update(id: number, dep: Department): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, dep, { headers: this.headers });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }
}
