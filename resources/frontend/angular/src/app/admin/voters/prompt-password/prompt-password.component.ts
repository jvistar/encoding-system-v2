import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Iuser } from '../../../shared/models/iuser';
import { HashService } from '../../../shared/services/hash.service';
import { ExportTreeExcelService } from '../../../shared/services/export-tree-excel.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-prompt-password',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './prompt-password.component.html',
  styleUrl: './prompt-password.component.scss',
})
export class PromptPasswordComponent {
  filename: FormControl = new FormControl();
  password: FormControl = new FormControl();
  user: Iuser;
  
  constructor(private matDialogRef: MatDialogRef<PromptPasswordComponent>, private hashSvc: HashService,
     private exportTreeExcelSvc: ExportTreeExcelService, private matSnackBar: MatSnackBar,
     @Inject(MAT_DIALOG_DATA) private data: any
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
  
  close() {
    this.matDialogRef.close();
  }

  onEnterPassword(e: any) {
    const password = e.target.value;
    const filename = this.filename.value;

    if (!password) {
      this.matSnackBar.open("Please enter admin password.", 'OK', {duration: 3000});
      return;
    }

    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      username: this.user.username,
      password: e.target.value,
      user: this.user,
      brgyname: this.data.brgyname,
      token: token,
    };

    this.exportTreeExcelSvc.requirePassword(postData)
      .subscribe({
        next: (response: any) => {
          this.matSnackBar.open(response.message, 'OK', {duration: 3000});

          if (response.status == 1) {
            this.exportTreeExcelSvc.exportTreeToExcel(this.data.data, filename + '.xlsx');
            this.matDialogRef.close();
          }
        }, 
        error: (error: HttpErrorResponse) => {
          this.matSnackBar.open(error.message, 'OK', {duration: 3000});
          console.error(error);
        }
      })
  }

}
