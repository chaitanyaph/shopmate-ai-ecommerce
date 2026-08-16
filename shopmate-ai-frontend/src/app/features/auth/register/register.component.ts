import { FormsModule } from '@angular/forms';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly confirmPassword = signal('');
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly passwordMismatch = computed(
    () => this.confirmPassword().length > 0 && this.password() !== this.confirmPassword(),
  );

  protected readonly canSubmit = computed(
    () =>
      !this.loading() &&
      !!this.name().trim() &&
      !!this.email().trim() &&
      this.password().length >= 6 &&
      !this.passwordMismatch(),
  );

  submit(): void {
    if (!this.canSubmit()) return;

    this.loading.set(true);
    this.error.set(null);

    this.authService.register(this.name().trim(), this.email().trim(), this.password()).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/']);
      },
      error: (err: unknown) => {
        this.loading.set(false);
        this.error.set((err as Error)?.message ?? 'Could not create your account.');
      },
    });
  }
}
