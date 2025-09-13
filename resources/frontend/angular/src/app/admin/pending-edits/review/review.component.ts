import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { HashService } from '../../../shared/services/hash.service';
import { Iuser } from '../../../shared/models/iuser';
import { VoterService } from '../../../shared/services/voter.service';
import { ConfirmComponent } from '../../../shared/modal/confirm/confirm.component';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './review.component.html',
  styleUrl: './review.component.scss'
})
export class ReviewComponent implements OnInit {
  frmOriginalData: FormGroup;
  frmRequestEdit: FormGroup;

  origCat: any;
  requestCat: any;

  changedFields: Set<string> = new Set();

  constructor(@Inject(MAT_DIALOG_DATA) private data: any, private fb: FormBuilder, 
  private hashSvc: HashService, private matDialog: MatDialog, private voterSvc: VoterService,
  private matSnackBar: MatSnackBar, private matDialogRef: MatDialogRef<ReviewComponent>) {
    this.frmOriginalData = this.fb.group({
      id: null,
      brgy: null,
      category: null,
      head: [null],
      lastname: null,
      firstname: null,
      middle: [null],
      dob: null,
      address: null,
      precinct: null,
    });

    this.frmRequestEdit = this.fb.group({
      id: null,
      brgy: null,
      category: null,
      head: [null],
      lastname: null,
      firstname: null,
      middle: [null],
      dob: null,
      address: null,
      precinct: null,
    });

    console.log(this.data);
  }

  ngOnInit(): void {
    this.patchForms();
  }

  patchForms() {
    this.patchFrmOriginal();
    this.patchFrmRequestEdit();
    this.compareData();
  }

  patchFrmOriginal() {
    const orig = this.data.original;
    const top = orig.top_voter;
    const coordinator = orig.coordinator_voter;
    const leader = orig.leader_voter;
    
    this.origCat = orig.category.id;
    let head: any;

    switch (this.origCat) {
      case 1:
        head = null;
        break;
      case 2:
      case 5:
        head = top.lastname + ', ' + top.firstname + (top.middle ? (' ' + top.middle.charAt(0)) : '');
        break;
      case 3:
      case 6:
        head =  coordinator.lastname + ', ' + coordinator.firstname + (coordinator.middle ? (' ' + coordinator.middle.charAt(0)) : '');
        break;
      case 4:
        head =  leader.lastname + ', ' + leader.firstname +  (leader.middle ? (' ' + leader.middle.charAt(0)) : '');
        break;
    }

    this.frmOriginalData.patchValue({
      id: orig.id,
      brgy: orig.barangay.name,
      category: orig.category.name,
      head: head,
      lastname: orig.lastname,
      firstname: orig.firstname,
      middle: orig.middle,
      dob: orig.dob,
      address: orig.address,
      precinct: orig.precinct,
    });
  }

  patchFrmRequestEdit() {
    const request = this.data.request;

    const top = request.top_voter;
    const coordinator = request.coordinator_voter;
    const leader = request.leader_voter;

    this.requestCat = request.category.id;
    let head: any;
    switch (this.requestCat) {
      case 1:
        head = null;
        break;
      case 2:
      case 5:
        head = top.lastname + ', ' + top.firstname + (top.middle ? (' ' + top.middle.charAt(0)) : '');
        break;
      case 3:
      case 6:
        head = coordinator.lastname + ', ' + coordinator.firstname + (coordinator.middle ? (' ' + coordinator.middle.charAt(0)) : '');
        break;
      case 4:
        head = leader.lastname + ', ' + leader.firstname + (leader.middle ? (' ' + leader.middle.charAt(0)) : '');
        break;
    }

    this.frmRequestEdit.patchValue({
      id: request.id,
      brgy: request.barangay.name,
      category: request.category.name,
      head: head,
      lastname: request.lastname,
      firstname: request.firstname,
      middle: request.middle,
      dob: request.dob,
      address: request.address,
      precinct: request.precinct,
    });
  }

  compareData() {
    this.changedFields.clear(); // Clear previous changes
    const originalData = this.frmOriginalData.value;
    const updatedData = this.frmRequestEdit.value;

    Object.keys(updatedData).forEach(key => {
      if (updatedData[key] !== originalData[key]) {
        this.changedFields.add(key); // Add changed field to the set
      }
    });
  }

  onConfirmOrDeny(n: boolean) {
    const token = this.hashSvc.getItem('auth_token') as string;
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const voterId = this.data.request.voterid;

    const payLoad = {
      token: token,
      data: {
        user: userInfo,
        request: {
          approved: n,
          voterid: voterId
        }
      }
    }

    const confirm = this.matDialog.open(ConfirmComponent, {
      width: '350px',
      data: {
        title: n ? 'Confirm Request' : 'Deny Request',
        body: 'Are you sure? Action cannot be undone.',
        yesBtn: 'YES',
        noBtn: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.updateRequest(payLoad);
      }
    });
  }

  updateRequest(payLoad: any) {
    this.voterSvc.updateRequest(payLoad)
      .subscribe({
        next: (response: IServerResponse) => {
          this.matSnackBar.open(response.message, 'OK', {duration: 3000});
          this.matDialogRef.close();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        }
      })
  }

}
