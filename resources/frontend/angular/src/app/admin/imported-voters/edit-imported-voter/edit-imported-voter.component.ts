import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BarangayService } from '../../../shared/services/barangay.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSelectModule } from '@angular/material/select';
import { ConfirmComponent } from '../../../shared/modal/confirm/confirm.component';
import { HashService } from '../../../shared/services/hash.service';
import { Iuser } from '../../../shared/models/iuser';
import { VoterService } from '../../../shared/services/voter.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-imported-voter',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './edit-imported-voter.component.html',
  styleUrl: './edit-imported-voter.component.scss'
})
export class EditImportedVoterComponent implements OnInit {
  frmImportedVoter: FormGroup;
  barangays: any = [];

  voterBrgy: number = 0;
  constructor(
    @Inject(MAT_DIALOG_DATA) public voter: any,
    private matDialog: MatDialog,
    private fb: FormBuilder,
    private hashSvc: HashService,
    private brgySvc: BarangayService,
    private matSnackBar: MatSnackBar,
    private voterSvc: VoterService,
    private matDialogRef: MatDialogRef<EditImportedVoterComponent>
  ) {
    this.frmImportedVoter = this.fb.group({
      id: null,
      lastname: [null, [Validators.required]],
      firstname: [null, [Validators.required]],
      middle: null,
      address: null,
      precinct: null,
      brgy: [null, [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.getAllBarangays();

    this.frmImportedVoter.patchValue({
      id: this.voter.id,
      lastname: this.voter.lastname,
      firstname: this.voter.firstname,
      middle: this.voter.middle,
      address: this.voter.address,
      precinct: this.voter.precinct,
      brgy: this.voter.brgy
    });
  }

  getAllBarangays() {
    this.brgySvc.getAllBarangays().subscribe({
      next: (response: IServerResponse) => {
        this.barangays = response.data;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  onApplyChanges() {
    const confirm = this.matDialog.open(ConfirmComponent, {
      width: '450px',
      data: {
        title: 'System Confirm',
        body: 'Are you sure you want to apply the changes?',
        yesBtn: 'YES',
        noBtn: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.applyChanges();
      }
    });
  }

  applyChanges() {
    const token = this.hashSvc.getItem('auth_token') as string;
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    const postData = {
      token: token,
      payLoad: {
        userid: userInfo.id,
        data: this.frmImportedVoter.value
      }
    };

    this.voterSvc.updateImportedVoterData(postData)
      .subscribe({
        next: (response) => {
          this.matSnackBar.open(response.message, 'OK', {duration: 3000});
          this.matDialogRef.close();
        },
        error: (error) => {
          console.error(error);
        }
      })
    
  }


}
