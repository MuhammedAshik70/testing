// src/app/services/hall.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HallService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getAllHalls(): Observable<any> {
    return this.http.get(`${this.apiUrl}/halls`, { headers: this.getHeaders() });
  }

  getPublicHalls(): Observable<any> {
    // This endpoint should filter based on user role (VIP halls only for VIP users)
    return this.http.get(`${this.apiUrl}/halls`, { headers: this.getHeaders() });
  }

  getHallById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/halls/${id}`, { headers: this.getHeaders() });
  }

  getChildHalls(parentId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/halls/${parentId}/children`, { headers: this.getHeaders() });
  }

  createHall(hallData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/halls`, hallData, { headers: this.getHeaders() });
  }

  updateHall(id: number, hallData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/halls/${id}`, hallData, { headers: this.getHeaders() });
  }

  deleteHall(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/halls/${id}`, { headers: this.getHeaders() });
  }
}