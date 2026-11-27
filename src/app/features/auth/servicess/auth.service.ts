import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import {
  User,
  LoginRequest,
  RegisterRequest
} from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [];

  private currentUserSubject =
    new BehaviorSubject<User | null>(null);

  currentUser$ = this.currentUserSubject.asObservable();

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  register(request: RegisterRequest): {
    success: boolean;
    message: string;
  } {

    const exists = this.users.some(
      user => user.email.toLowerCase() === request.email.toLowerCase()
    );

    if (exists) {
      return {
        success: false,
        message: 'Email address is already registered.'
      };
    }

    const newUser: User = {
      id: Date.now(),
      fullName: request.fullName,
      email: request.email,
      password: request.password
    };

    this.users.push(newUser);

    return {
      success: true,
      message: 'Registration successful!'
    };
  }

  login(request: LoginRequest): {
    success: boolean;
    message: string;
  } {

    const user = this.users.find(
      item =>
        item.email.toLowerCase() === request.email.toLowerCase() &&
        item.password === request.password
    );

    if (!user) {
      return {
        success: false,
        message: 'Invalid email or password.'
      };
    }

    this.currentUserSubject.next(user);

    return {
      success: true,
      message: 'Login successful!'
    };
  }

  logout(): void {
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }
}
