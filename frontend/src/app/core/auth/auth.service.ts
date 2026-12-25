import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { User } from '../../shared/models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'https://lass-and-lad-1.onrender.com/api/v1';
  currentUser = signal<User | null>(null);

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<{ user: User }>(`${this.apiUrl}/auth/login`, { email, password }).pipe(
      tap((res) => this.currentUser.set(res.user))
    );
  }

  logout() {
    return this.http.post(`${this.apiUrl}/auth/logout`, {}).pipe(
      tap(() => this.currentUser.set(null))
    );
  }
}
