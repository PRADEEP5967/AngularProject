import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss'
})
export class ForgotPasswordComponent {

  email = '';
  message = '';

  submit(): void {
    this.message = `Demo: password recovery would be sent to ${this.email.trim()}.`;
  }
}

export { ForgotPasswordComponent as ForgotPassword };
