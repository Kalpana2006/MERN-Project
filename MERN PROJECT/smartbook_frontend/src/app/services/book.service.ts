import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BookService {
  constructor(private http: HttpClient) {}
  getBooks(params?: any) { return this.http.get(`${environment.apiUrl}/books`, { params }); }
  getBook(id: string) { return this.http.get(`${environment.apiUrl}/books/${id}`); }
  createBook(data: any) { return this.http.post(`${environment.apiUrl}/books`, data); }
  updateBook(id: string, data: any) { return this.http.put(`${environment.apiUrl}/books/${id}`, data); }
  deleteBook(id: string) { return this.http.delete(`${environment.apiUrl}/books/${id}`); }
}
