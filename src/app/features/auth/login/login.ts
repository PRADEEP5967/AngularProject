import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../servicess/auth.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {

  email = '';
  password = '';
  showPassword = false;
  errorMessage = '';

  constructor(
  private authService: AuthService,
  private router: Router,
  private route: ActivatedRoute
) {}

  login(): void {
    this.errorMessage = '';

    const result = this.authService.login({
      email: this.email.trim(),
      password: this.password
    });

    if (!result.success) {
      this.errorMessage = result.message;
      return;
    }
    const returnUrl =
  this.route.snapshot.queryParamMap.get('returnUrl') || '/';

    this.router.navigateByUrl(returnUrl);

  }
}

export { LoginComponent as Login };
