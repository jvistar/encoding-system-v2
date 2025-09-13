import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { UserService } from '../../../../shared/services/user.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../../../shared/validators/password-match';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Iuser } from '../../../../shared/models/iuser';
import { HashService } from '../../../../shared/services/hash.service';
import { IServerResponse } from '../../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { ConfirmComponent } from '../../../../shared/modal/confirm/confirm.component';
@Component({
  selector: 'app-new-user',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule
  ],
  templateUrl: './new-user.component.html',
  styleUrl: './new-user.component.scss',
})
export class NewUserComponent implements OnInit {
  curUser: Iuser;
  frmUser: FormGroup;
  
  constructor(private userSvc: UserService, private fb: FormBuilder, private matSnackBar: MatSnackBar, private hashSvc: HashService,
    private matDialogRef: MatDialogRef<NewUserComponent>, private matDialog: MatDialog
  ) {
    this.frmUser = this.fb.group({
      firstname: [null, Validators.required],
      mi: [null],
      lastname: [null, Validators.required],
      level: [null, Validators.required],
      username: [null, Validators.required],
      name: [null],
      password: [null, Validators.required],
      retypePassword: [null, Validators.required]
    }, {
      validators: passwordMatchValidator
    });

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.curUser = {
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

  initFormControls() {
    this.frmUser = this.fb.group({
      firstname: [null, Validators.required],
      mi: [null],
      lastname: [null, Validators.required],
      level: [null, Validators.required],
      username: [null, Validators.required],
      name: [null],
      password: [null, Validators.required],
      retypePassword: [null, Validators.required]
    }, {
      validators: passwordMatchValidator
    });
  }

  onSaveNewUser() {
   if (this.frmUser.invalid) {
    this.matSnackBar.open("Don't leave the required fields empty.", "OK", {
      duration: 5000
    });

    return;
   }

   const token = this.hashSvc.getItem('auth_token') as string;
   const userData = this.frmUser.value as Iuser;
   const mi = userData.mi ? userData.mi : '';
   const postData = {
    data: {
      name: userData.firstname.concat(',', mi, ',', userData.lastname),
      level: userData.level,
      username: userData.username,
      password: userData.password,
      firstname: userData.firstname,
      lastname: userData.lastname
    },
    user: this.curUser,
    token: token
   };

   console.log(postData);
   this.saveNewUser(postData);
  }

  saveNewUser(postData: any) {
    this.userSvc.saveNewUser(postData)
      .subscribe({
        next: (response: IServerResponse) => {
          this.matSnackBar.open(response.message, "OK", {
            duration: 5000
          });

          this.matDialog.open(ConfirmComponent, {
            width: '300px',
            data: {
              title: 'New User',
              body: 'Do you want to add new user?',
              yesBtn: 'YES',
              noBtn: 'NO'
            }
          }).afterClosed().subscribe((response: number) => {
            if (response == 0) {
              this.matDialogRef.close();
            } else {
              this.initFormControls();
            }
          });
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        }
      })
  }
}
