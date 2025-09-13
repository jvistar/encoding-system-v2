import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HashService } from '../../../../shared/services/hash.service';
import { BarangayService } from '../../../../shared/services/barangay.service';
import { Iuser } from '../../../../shared/models/iuser';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-new-brgy',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatInputModule,
    MatFormFieldModule,
    MatChipsModule,
    MatIconModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatSnackBarModule,
    MatCheckboxModule
  ],
  templateUrl: './new-brgy.component.html',
  styleUrl: './new-brgy.component.scss'
})
export class NewBrgyComponent {
  newForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private matSnackBar: MatSnackBar,
    private hashSvc: HashService,
    private brgySvc: BarangayService,
    private matDialogRef: MatDialogRef<NewBrgyComponent>
  ) {
    this.newForm = this.fb.group({
      barangayName: [null, [Validators.required]],
      target: [0, [Validators.required]],
      population: [0, [Validators.required]],
      particular: false,
    });
  }

  onSubmit() {
    if (this.newForm.invalid) {
      this.matSnackBar.open(`Please don't leave required field empty.`, 'OK', {duration: 3000});
      return;
    }

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const token = this.hashSvc.getItem('auth_token') as string;
    const data = this.newForm.value;
    
    const postData = {
      token: token,
      payLoad: {
        user: userInfo,
        data: data
      }
    };

    this.brgySvc.newBarangay(postData).subscribe({
      next: (response: any) => {
        this.matSnackBar.open(response.message, 'OK', {duration: 3000});
        this.matDialogRef.close();
      },
      error: (error: HttpErrorResponse) => {
        this.matSnackBar.open(error.message);
      }
    });
    
    
  }
}
