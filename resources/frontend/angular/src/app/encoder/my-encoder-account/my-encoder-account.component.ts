import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Iuser } from '../../shared/models/iuser';
import { HashService } from '../../shared/services/hash.service';
import { passwordMatchValidator } from '../../shared/validators/password-match';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '../../shared/services/user.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { LoginService } from '../../shared/services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-encoder-account',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatCheckboxModule
  ],
  templateUrl: './my-encoder-account.component.html',
  styleUrl: './my-encoder-account.component.scss'
})
export class MyEncoderAccountComponent implements OnInit {
  frmUser: FormGroup;
  userInfo?: Iuser;

  constructor(private fb: FormBuilder, private hashSvc: HashService, private userSvc: UserService, 
    private loginSvc: LoginService, private matDialogRef: MatDialogRef<MyEncoderAccountComponent>,
    private router: Router,
    @Inject(MAT_DIALOG_DATA) public data: any, private matSnackBar: MatSnackBar) {
    this.frmUser = this.fb.group({
      id: [null],
      firstname: [null, Validators.required],
      mi: [null],
      lastname: [null, Validators.required],
      level: [ null, Validators.required],
      username: [null, Validators.required],
      name: [null],
      password: [null],
      retypePassword: [null],
      editPassword: [false]
    }, {
      validators: passwordMatchValidator
    });

    this.frmUser.get('editPassword')?.valueChanges.subscribe((isChecked) => {
      if (isChecked) {
        this.frmUser.get('password')?.setValidators(Validators.required);
        this.frmUser.get('retypePassword')?.setValidators(Validators.required);
      } else {
        this.frmUser.get('password')?.clearValidators();
        this.frmUser.get('retypePassword')?.clearValidators();
      }
      this.frmUser.get('password')?.updateValueAndValidity();
      this.frmUser.get('retypePassword')?.updateValueAndValidity();
    });
  }

  ngOnInit(): void {
    this.userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.frmUser.patchValue({
      id: this.userInfo.id,
      firstname: this.userInfo.name.split(',')[0],
      lastname: this.userInfo.name.split(',')[2],
      mi: this.userInfo.name.split(',')[3] ? this.userInfo.name.split(',')[3] : null,
      name: this.userInfo.name,
      username: this.userInfo.username,
      level: this.userInfo.level == 1 ? "1" : "2"
    });

    this.frmUser.controls['level'].disable();
  }

  onUpdateUser() {
    if (this.frmUser.invalid) {
      this.matSnackBar.open("Don't leave the required fields empty.", "OK", {
        duration: 5000
      });
  
      return;
     }

      const token = this.hashSvc.getItem('auth_token') as string;
      const userData = this.frmUser.getRawValue() as Iuser;
      const mi = userData.mi ? userData.mi : '';
      const postData = {
        data: {
          id: userData.id,
          name: userData.firstname.concat(',', mi, ',', userData.lastname),
          level: userData.level,
          username: userData.username,
          password: userData.password,
          firstname: userData.firstname,
          mi: mi,
          lastname: userData.lastname,
          editPassword: userData.editPassword
        },
        user: this.userInfo,
        token: token
      };

      this.updateMyEncoderAccount(postData);
  }

  updateMyEncoderAccount(postData: any) {
    this.userSvc.updateMyEncoderAccount(postData)
      .subscribe({
        next: (response: IServerResponse) => {

          if (response.status == 200) {
            this.matSnackBar.open(response.message, "", {duration: 2000})
              .afterDismissed().subscribe(() => {
                this.countDownToLogout();
              });
          }

          this.matDialogRef.close();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        }
      });
  }

  countDownToLogout() {
    const durationInSeconds = 5;
    const snackBarRef = this.matSnackBar.open(
      `Will log you out in ${durationInSeconds} seconds...`,
      'Logout',
      {
        duration: durationInSeconds * 1000,
      }
    );

    let secondsRemaining = durationInSeconds;

    const intervalId = setInterval(() => {
      secondsRemaining--;

      if (secondsRemaining > 0) {
        snackBarRef.instance.snackBarRef?.dismiss();
        this.matSnackBar.open(
          `Will log you out in ${secondsRemaining} seconds...`,
          'Logout',
          {
            duration: (secondsRemaining + 1) * 1000,
          }
        );
      } else {
        clearInterval(intervalId);
        this.logout();
      }
    }, 1000);

    snackBarRef.onAction().subscribe(() => {
      clearInterval(intervalId); 
      this.logout();
    });
  }

  logout() {
    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      data: this.userInfo,
      user: this.userInfo,
      token: token
    }

    this.loginSvc.logout(postData).subscribe({
      next: (response: IServerResponse) => {
        if (response.status == 200) {
          this.hashSvc.removeItem('user');
          this.hashSvc.removeItem('auth_token');
  
          this.router.navigate(['/']);
        }
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      }
    })
  }
}
