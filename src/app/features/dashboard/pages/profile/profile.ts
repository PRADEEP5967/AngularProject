import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { UserProfile } from '../../models/profile.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {

  private fb = inject(FormBuilder);
  private profileService = inject(ProfileService);

  saved = false;
  submitted = false;

  profileForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [
      Validators.required,
      Validators.pattern(/^[6-9]\d{9}$/)
    ]],
    address: ['', Validators.required],
    city: ['', Validators.required],
    country: ['', Validators.required],
    bio: ['', Validators.maxLength(200)]
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  get f() {
    return this.profileForm.controls;
  }

  loadProfile(): void {
    const profile = this.profileService.getProfile();

    this.profileForm.patchValue({
      fullName: profile.fullName,
      email: profile.email,
      phone: profile.phone,
      address: profile.address,
      city: profile.city,
      country: profile.country,
      bio: profile.bio
    });
  }

  saveProfile(): void {
    this.submitted = true;
    this.saved = false;

    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const updatedProfile: UserProfile = {
      id: this.profileService.getProfile().id,
      ...this.profileForm.getRawValue()
    };

    this.profileService.updateProfile(updatedProfile);

    this.saved = true;
    this.submitted = false;
  }

  cancelEdit(): void {
    this.loadProfile();
    this.profileForm.markAsPristine();
    this.profileForm.markAsUntouched();
    this.saved = false;
    this.submitted = false;
  }
}
