import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserProfile } from '../models/profile.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private profileSubject = new BehaviorSubject<UserProfile>({
    id: 'USR-001',
    fullName: 'Pradeep Sahani',
    email: 'pradeep@example.com',
    phone: '9876543210',
    address: 'Civil Lines',
    city: 'Jaunpur',
    country: 'India',
    bio: 'Travel lover and hotel explorer.'
  });

  profile$ = this.profileSubject.asObservable();

  getProfile(): UserProfile {
    return this.profileSubject.value;
  }

  updateProfile(profile: UserProfile): void {
    this.profileSubject.next(profile);
  }
}
