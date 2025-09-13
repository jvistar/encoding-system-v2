import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Iuser } from '../../../../shared/models/iuser';
import { UserService } from '../../../../shared/services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HashService } from '../../../../shared/services/hash.service';
import { passwordMatchValidator } from '../../../../shared/validators/password-match';
import { IServerResponse } from '../../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule
  ],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.scss'
})
export class EditUserComponent implements OnInit {
  curUser: Iuser;
  frmUser: FormGroup;

  constructor(private userSvc: UserService, private fb: FormBuilder, private matSnackBar: MatSnackBar, private hashSvc: HashService,
    @Inject(MAT_DIALOG_DATA) public data: any, private matDialogRef: MatDialogRef<EditUserComponent>
  ) {
    this.frmUser = this.fb.group({
      id: null,
      firstname: [null, Validators.required],
      mi: [null],
      lastname: [null, Validators.required],
      level: [null, Validators.required],
      username: [null, Validators.required],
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
    this.frmUser.patchValue( {
      id: this.data.id,
      firstname: this.data.firstname,
      mi: this.data.mi,
      lastname: this.data.lastname,
      level: this.data.level === 1 ? "1" : "2",
      username: this.data.username
    })
  }

  onUpdateUser() {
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
        id: userData.id,
        name: userData.firstname.concat(',', mi, ',', userData.lastname),
        level: userData.level,
        username: userData.username,
        firstname: userData.firstname,
        lastname: userData.lastname
      },
     user: this.curUser,
     token: token
    };
 
    this.updateUser(postData);
   }
 
   updateUser(postData: any) {
     this.userSvc.updateUser(postData)
       .subscribe({
         next: (response: IServerResponse) => {
           this.matSnackBar.open(response.message, "OK", {
             duration: 5000
           });

           this.matDialogRef.close();

          console.log(response);
         },
         error: (error: HttpErrorResponse) => {
           console.error(error);
         }
       })
   }
}
