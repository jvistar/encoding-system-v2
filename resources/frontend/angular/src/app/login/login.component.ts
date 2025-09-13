import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../shared/services/login.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { HashService } from '../shared/services/hash.service';
import { Iuser } from '../shared/models/iuser';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, FormsModule, MatSnackBarModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  frmLogin: FormGroup;

  constructor(private fb: FormBuilder, private loginSvc: LoginService, private router: Router, private hashSvc: HashService, private matSnackBar: MatSnackBar) {
    const userInfo = this.hashSvc.getItem('user') ? JSON.parse(this.hashSvc.getItem('user')) as Iuser : undefined;

    if (userInfo) {
      if (userInfo.level == 1) {
        this.router.navigate(['/admin']);
      } else if (userInfo.level == 2) {
        this.router.navigate(['/encoder']);
      }
    }
    
    this.frmLogin = this.fb.group({
      username: [null, Validators.required],
      password: [null, Validators.required]
    });
  }

  login() {
    if (this.frmLogin.valid) {
      this.loginSvc.login(this.frmLogin.value).subscribe({
        next: (response: any) => {
          console.log(response.user);
          const user = response.user as Iuser;
          this.hashSvc.setItem('auth_token', response.token);
          this.hashSvc.setItem('user', JSON.stringify(response.user));

          if (user.level == 1) {
            console.log('admin');
            this.router.navigate(['/admin']);
          } else if (user.level == 2) {
            console.log('encoder');
            this.router.navigate(['/encoder']);
          }
        },
        error: (error) => {
          if (error == 401) {
            this.matSnackBar.open("Invalid username or password", "OK", {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'bottom'
            });
          }
        }
      });
    }
  }
}
