import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { VoterService } from '../../../shared/services/voter.service';
import { HashService } from '../../../shared/services/hash.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DatePipe } from '@angular/common';
import { ConfirmComponent } from '../../../shared/modal/confirm/confirm.component';
import { Iuser } from '../../../shared/models/iuser';

@Component({
  selector: 'app-confirm-already-encoded',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './confirm-already-encoded.component.html',
  styleUrl: './confirm-already-encoded.component.scss',
  providers: [DatePipe]
})
export class ConfirmAlreadyEncodedComponent implements OnInit {
  frmVoter: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private voterSvc: VoterService,
    private hashSvc: HashService,
    private matSnackBar: MatSnackBar,
    private datePipe: DatePipe,
    private matDialogRef: MatDialogRef<ConfirmAlreadyEncodedComponent>,
    private confirmDialog: MatDialog,
  ) {
    console.log(data);
    
    this.frmVoter = this.fb.group({
      iId: [null],
      id: [null, Validators.required],
      firstname: [null, Validators.required],
      middle: [null],
      lastname: [null, Validators.required],
      dob: [null],
      address: [null],
      precinct: [null]
    });
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm() {
    const v = this.data;

    const date = new Date();
    const localDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()); // Removes timezone offset

    const formattedDate = this.datePipe.transform(localDate, 'yyyy-MM-dd');

    
    this.frmVoter.patchValue({
      iId: v.id,
      id: v.votersId ? v.votersId : null,
      firstname: v.firstname,
      middle: v.vmiddle ? v.vmiddle : v.middle,
      lastname: v.lastname,
      dob: v.vdob ? v.vdob : (v.dob ? v.dob : formattedDate),
      address: v.vaddress ? v.vaddress : v.address,
      precinct: v.vprecinct ? v.vprecinct : v.precinct
    });
  }

  onKeyDown(e: KeyboardEvent) {
    if (e.key === "Enter") {
      const token = this.hashSvc.getItem('auth_token') as string;
      const id = this.frmVoter.get('id')?.value;

      const postData = {
        token: token,
        id: id
      };

      this.voterSvc.getVoterById(postData).subscribe({
        next: (res: any) => {
          const data = res.data;

          if (!data) {
            this.matSnackBar.open('Voter not found', 'OK', {duration: 3000});
            this.frmVoter.get('id')?.reset();
          }
        },
        error: (err: any) => {
          console.error(err);
        }
      })
    }
  }

  onConfirm() {
    const confirm = this.confirmDialog.open(ConfirmComponent, {
      width: '450px',
      data: {
        title: 'System Confirm',
        body: 'Are you sure you want to confirm this voter as already encoded?',
        yesBtn: 'YES',
        noBtn: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.setAlreadyEncoded();
      }
    });
  }

  setAlreadyEncoded() {
    const token = this.hashSvc.getItem('auth_token') as string;
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const data = this.frmVoter.value;
    
    const postData = {
      token: token,
      payLoad: {
        userId: userInfo.id,
        data: data
      }
    };

    this.voterSvc.setAlreadyEncoded(postData)
      .subscribe({
        next: (response: any) => {
          this.matSnackBar.open(response.message, 'OK', {duration: 3000});
          this.matDialogRef.close(true);
        },
        error: (error) => {
          console.error(error);
        }
      });
  }
}

