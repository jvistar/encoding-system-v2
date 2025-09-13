import { Component, ElementRef, inject, Inject, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatChipInputEvent, MatChipsModule} from '@angular/material/chips';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { map, Observable, of, startWith } from 'rxjs';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { HashService } from '../../../../shared/services/hash.service';
import { UserService } from '../../../../shared/services/user.service';
import { IServerResponse } from '../../../../shared/models/iserver-response';
import { MatTableDataSource } from '@angular/material/table';
import { Iuser } from '../../../../shared/models/iuser';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BarangayService } from '../../../../shared/services/barangay.service';

@Component({
  selector: 'app-edit-brgy',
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
    AsyncPipe,
    MatSnackBarModule
  ],
  templateUrl: './edit-brgy.component.html',
  styleUrl: './edit-brgy.component.scss'
})
export class EditBrgyComponent {
  editForm: FormGroup;
  barangay: any;

  users: any[] = [];

  filteredUsers$: Observable<any[]> = of([]);
  assignedEncoders: any[] = [];
  encoders: string[] = [];

  @ViewChild('encoderInput') encoderInput:any;

  announcer = inject(LiveAnnouncer);


  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any, private hashSvc: HashService, private userSvc: UserService,
    private fb: FormBuilder, private matSnackBar: MatSnackBar, private brgySvc: BarangayService, private matDialogRef: MatDialogRef<EditBrgyComponent>) {

      this.encoders = data.encoders;
    this.editForm = this.fb.group({
      id: [null],
      barangayName: [null, [Validators.required]],
      target: [null, [Validators.required]],
      population: [null, [Validators.required]],
      encoders: [null],
      assigned: [null]
    });
  }

  get ctrl() {
    if (!this.editForm) {
      throw new Error('Form not initialized yet.');
    }
    return this.editForm.controls;
  }

  ngOnInit(): void {
    this.getUsers();
    this.barangay = this.data;
    this.patchForm();
  }

  patchForm() {
    this.assignedEncoders = this.data.encoders;
    this.editForm.patchValue({
      id: this.barangay.id,
      barangayName: this.barangay.barangayName,
      target: this.barangay.target,
      population: this.barangay.population,
      assigned: this.assignedEncoders
    });

    
  }

  getUsers() {
      const token = this.hashSvc.getItem('auth_token') as string;
      this.userSvc.getUsers(token).subscribe({
        next: (response: IServerResponse) => {
          this.users = response.data.filter((user: any) => {
            return user.level == 2;
          });


          this.filteredUsers$ = this.editForm.get('encoders')!.valueChanges.pipe(
            startWith(null),
            map(value => {
              const encoder = typeof value === 'string' ? value : value?.name;
              return encoder ? this._filter(encoder) : this.users.slice();
            }),
          );
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        },
      });
    }

    private _filter(value: string): any[] {
      const filterValue = value.toLowerCase();
    
      return this.users.filter((user: any) => {
        const lastname = user.name?.toLowerCase() || ''; 
    
        return lastname.includes(filterValue);
      });
    }
    

  displayEncoder(encoder: any | null): any {
    return encoder ? `${encoder.lastname}, ${encoder.firstname} ${encoder.middle ? encoder.middle + '.' : ''}` : '';
      }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    
    if (value) {
      this.assignedEncoders.push(value);
    }

    // Clear the input value
    event.chipInput!.clear();

    this.ctrl['encoder'].setValue(null);
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    const newEncoder = event.option.value;
    const isDuplicate = this.assignedEncoders.some(encoder => encoder.id === newEncoder.id);

    if (!isDuplicate) {
        this.assignedEncoders.push(newEncoder);
        this.encoderInput.nativeElement.value = '';
        this.ctrl['encoders'].setValue(null);
    } else {
        this.matSnackBar.open('Encoder is already assigned.', 'OK', {duration: 3000});
    }
  }


  remove(encoder: any) {
    const index = this.assignedEncoders.indexOf(encoder);
    if (index >= 0) {
      this.assignedEncoders.splice(index, 1);
    }
  }
  onSubmit() {
    if (this.editForm.invalid) {
      this.matSnackBar.open(`Please don't leave required field empty.`, 'OK', {duration: 3000});
      return;
    }

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const token = this.hashSvc.getItem('auth_token') as string;
    const data = this.editForm.value;
    
    const postData = {
      token: token,
      payLoad: {
        user: userInfo,
        data: data
      }
    };

    this.brgySvc.storeAssignedToBrgy(postData).subscribe({
      next: (response: any) => {
        this.matSnackBar.open(response.message, 'OK', {duration: 3000});
        this.matDialogRef.close();
      },
      error: (error: HttpErrorResponse) => {
        this.matSnackBar.open(error.message);
      }
    });
  }

  goBack() {

  }
}
