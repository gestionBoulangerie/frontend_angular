// src/app/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TokenResponse } from '../model/token-response';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  registerForm!: FormGroup;
  isLoginMode = true;
  isLoading = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.initializeForms();
  }

  initializeForms(): void {
    // Formulaire de connexion
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // Formulaire d'inscription
    this.registerForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  // Validateur personnalisé pour vérifier la correspondance des mots de passe
  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ mismatch: true });
      return { mismatch: true };
    }
    return null;
  }

  // Basculer entre login et register
  switchMode(): void {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
    this.resetForms();
  }

  resetForms(): void {
    this.loginForm.reset();
    this.registerForm.reset();
  }

  // Connexion
 onLogin(): void {
  if (this.loginForm.valid) {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: (response: TokenResponse) => {
        this.authService.saveToken(response.access_token);
        this.authService.saveUser(response.user);  // ✅ On sauvegarde aussi l'utilisateur
        console.log("connecté", response.user);
        this.router.navigate(['/accueil']); 
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Échec de la connexion. Veuillez vérifier vos informations.';
        this.isLoading = false;
      }
    });
  } else {
    this.markFormGroupTouched(this.loginForm);
  }
}

  // Inscription
  onRegister(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const formData = this.registerForm.value;

      // Simulation d'une API call
      setTimeout(() => {
        // Ici vous feriez appel à votre service d'inscription
        console.log('Inscription réussie', formData);
        alert('Inscription réussie ! Bienvenue dans la famille La Douce Pâtisserie 🧁');
        this.switchMode(); // Basculer vers le mode login après inscription
        this.isLoading = false;
      }, 1500);
    } else {
      this.markFormGroupTouched(this.registerForm);
    }
  }

  // Marquer tous les champs comme touchés pour afficher les erreurs
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Méthodes utilitaires pour les templates
  getLoginControl(controlName: string) {
    return this.loginForm.get(controlName);
  }

  getRegisterControl(controlName: string) {
    return this.registerForm.get(controlName);
  }

  isLoginFieldInvalid(fieldName: string): boolean {
    const field = this.getLoginControl(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  isRegisterFieldInvalid(fieldName: string): boolean {
    const field = this.getRegisterControl(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
}