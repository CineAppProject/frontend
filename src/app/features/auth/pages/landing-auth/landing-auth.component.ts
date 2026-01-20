import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-landing-auth',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-slate-100">
        
        <div class="text-center">
          <div class="mx-auto h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
             <span class="text-white font-bold text-xl">C</span>
          </div>
          <h2 class="text-3xl font-bold text-slate-900 tracking-tight">
            {{ isRegistering ? 'Crear cuenta' : 'Bienvenido' }}
          </h2>
          <p class="mt-2 text-sm text-slate-500">
            {{ isRegistering ? 'Completa tus datos para registrarte' : 'Ingresa tus credenciales para continuar' }}
          </p>
        </div>

        <form *ngIf="!isRegistering" [formGroup]="loginForm" (ngSubmit)="onLogin()" class="mt-8 space-y-6">
          <div class="space-y-5">
            <div>
              <label for="email-login" class="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico</label>
              <input id="email-login" type="email" formControlName="email" required 
                class="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all text-slate-900" 
                placeholder="nombre@ejemplo.com">
              <div *ngIf="isLoginSubmitted && loginForm.get('email')?.invalid" class="mt-1">
                <p *ngIf="loginForm.get('email')?.hasError('required')" class="text-sm text-red-600">El correo es obligatorio</p>
                <p *ngIf="loginForm.get('email')?.hasError('email')" class="text-sm text-red-600">Formato de correo inválido</p>
              </div>
            </div>
            <div>
              <label for="password-login" class="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
              <input id="password-login" type="password" formControlName="password" required 
                class="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all text-slate-900" 
                placeholder="••••••••">
              <div *ngIf="isLoginSubmitted && loginForm.get('password')?.invalid" class="mt-1">
                <p *ngIf="loginForm.get('password')?.hasError('required')" class="text-sm text-red-600">La contraseña es obligatoria</p>
              </div>
            </div>
          </div>
          <div *ngIf="loginError" class="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
             {{ loginError }}
          </div>
          <div>
            <button type="submit" 
              class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
               Iniciar Sesión
            </button>
          </div>
        </form>
        
        

        <form *ngIf="isRegistering" [formGroup]="registerForm" (ngSubmit)="onRegister()" class="mt-8 space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
               <label for="name" class="block text-sm font-medium text-slate-700 mb-1">Nombre</label>
               <input id="name" type="text" formControlName="name" required 
                class="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900" placeholder="Nombre">
               <div *ngIf="isRegisterSubmitted && registerForm.get('name')?.invalid" class="mt-1">
                 <p *ngIf="registerForm.get('name')?.hasError('required')" class="text-sm text-red-600">El nombre es obligatorio</p>
               </div>
            </div>
            <div>
               <label for="surname" class="block text-sm font-medium text-slate-700 mb-1">Apellido</label>
               <input id="surname" type="text" formControlName="surname" required 
                class="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900" placeholder="Apellido">
               <div *ngIf="isRegisterSubmitted && registerForm.get('surname')?.invalid" class="mt-1">
                 <p *ngIf="registerForm.get('surname')?.hasError('required')" class="text-sm text-red-600">El apellido es obligatorio</p>
               </div>
            </div>
          </div>
          
          <div>
            <label for="email-reg" class="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico</label>
            <input id="email-reg" type="email" formControlName="email" required 
              class="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900" placeholder="nombre@ejemplo.com">
            <div *ngIf="isRegisterSubmitted && registerForm.get('email')?.invalid" class="mt-1">
               <p *ngIf="registerForm.get('email')?.hasError('required')" class="text-sm text-red-600">El correo es obligatorio</p>
               <p *ngIf="registerForm.get('email')?.hasError('email')" class="text-sm text-red-600">Formato de correo inválido</p>
            </div>
          </div>
          
          <div>
            <label for="phone" class="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
            <input id="phone" type="tel" formControlName="phone" required 
              class="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900" placeholder="Teléfono">
            <div *ngIf="isRegisterSubmitted && registerForm.get('phone')?.invalid" class="mt-1">
               <p *ngIf="registerForm.get('phone')?.hasError('required')" class="text-sm text-red-600">El teléfono es obligatorio</p>
               <p *ngIf="registerForm.get('phone')?.hasError('pattern')" class="text-sm text-red-600">El teléfono solo puede contener números</p>
            </div>
          </div>

          <div>
            <label for="password-reg" class="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
            <input id="password-reg" type="password" formControlName="password" required 
              class="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900" placeholder="••••••••">
            <div *ngIf="isRegisterSubmitted && registerForm.get('password')?.invalid" class="mt-1">
               <p *ngIf="registerForm.get('password')?.hasError('required')" class="text-sm text-red-600">La contraseña es obligatoria</p>
            </div>
          </div>

          <div>
            <button type="submit" 
              class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
              Registrarse
            </button>
          </div>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-slate-600">
            {{ isRegistering ? '¿Ya tienes una cuenta?' : '¿Aún no tienes cuenta?' }}
            <button (click)="toggleView()" class="font-semibold text-blue-600 hover:text-blue-500 focus:outline-none transition-colors">
              {{ isRegistering ? 'Inicia Sesión' : 'Regístrate gratis' }}
            </button>
          </p>
        </div>

      </div>
    </div>
  `,
    styles: []
})
export class LandingAuthComponent {
    isRegistering = false;
    isLoginSubmitted = false;
    isRegisterSubmitted = false;
    loginError = '';
    loginForm: FormGroup;
    registerForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router,
        private cd: ChangeDetectorRef
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required]
        });

        this.registerForm = this.fb.group({
            name: ['', Validators.required],
            surname: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
            password: ['', Validators.required]
        });
    }

    toggleView() {
        this.isRegistering = !this.isRegistering;
    }

    onLogin() {
        this.isLoginSubmitted = true;
        this.loginError = '';

        if (this.loginForm.invalid) {
            return;
        }

        const credentials = this.loginForm.value;
        this.authService.login(credentials).subscribe({
            next: (response) => {
                if (response.response === 'SUCCESS') {
                    console.log('Login successful', response);

                    if (response.userType === 'ADMIN') {
                        this.router.navigate(['/admin']);
                    } else {
                        this.router.navigate(['/movies']);
                    }
                } else if (response.response === 'FAIL') {
                    console.warn('Login failed', response);
                    this.loginError = 'Credenciales incorrectas. Verifique su correo y contraseña.';
                    this.cd.detectChanges();
                }
            },
            error: (err) => {
                console.error('Login error', err);
                this.loginError = 'Ocurrió un error al iniciar sesión. Intente nuevamente.';
            }
        });
    }

    onRegister() {
        this.isRegisterSubmitted = true;
        if (this.registerForm.invalid) {
            return;
        }

        const userData: User = this.registerForm.value;
        this.authService.register(userData).subscribe({
            next: (response) => {
                console.log('Registration successful', response);
                this.isRegistering = false;
                this.router.navigate(['/movies']);
            },
            error: (err) => {
                console.error('Registration failed', err);
                alert(`Error al registrar usuario: ${err.message || 'Error desconocido'}`);
            }
        });
    }
}
