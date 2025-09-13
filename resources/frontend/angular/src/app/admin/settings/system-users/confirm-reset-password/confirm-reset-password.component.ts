import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HashService } from '../../../../shared/services/hash.service';
import { Iuser } from '../../../../shared/models/iuser';
import { UserService } from '../../../../shared/services/user.service';
import { IServerResponse } from '../../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-confirm-reset-password',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './confirm-reset-password.component.html',
  styleUrl: './confirm-reset-password.component.scss'
})
export class ConfirmResetPasswordComponent implements OnInit{
  user: Iuser;
  password: FormControl = new FormControl();
  

  constructor(private matSnackBar: MatSnackBar, private hashSvc: HashService, 
    @Inject(MAT_DIALOG_DATA) public data: any, private userSvc: UserService, private matDialogRef: MatDialogRef<ConfirmResetPasswordComponent>
  ) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
      username: userInfo.username
    };
  }

  ngOnInit(): void {
    
  }


  onEnterPassword(e: any) {
    const password = e.target.value;

    if (!password) {
      this.matSnackBar.open("Please enter admin password.", 'OK', {duration: 5000});
      return;
    }

    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      id: this.data.id,
      firstname: this.data.firstname,
      lastname: this.data.lastname,
      password: 'siotefor2025',
      user: this.user,
      adminPassword: password,
      token: token,
    };
    
    this.resetUserPassword(postData);
  }

  resetUserPassword(postData: any) {
    this.userSvc.resetUserPassword(postData)
      .subscribe({
        next: (response: IServerResponse) => {
          this.matSnackBar.open(response.message, "OK", {duration: 5000});
          
          if (response.status == 1) {
            this.matDialogRef.close();
          }
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        }
      })
  }
}
