import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { HashService } from '../../../shared/services/hash.service';
import { Iuser } from '../../../shared/models/iuser';
import { VoterService } from '../../../shared/services/voter.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmComponent } from '../../../shared/modal/confirm/confirm.component';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-duplicate-list',
  standalone: true,
  imports: [
    MatButtonModule,
    DatePipe
  ],
  templateUrl: './duplicate-list.component.html',
  styleUrl: './duplicate-list.component.scss'
})
export class DuplicateListComponent {
  user: Iuser;
  @Input() dataChild: any;
  @Output() notifyParent: EventEmitter<any> = new EventEmitter();

  constructor(private hashSvc: HashService, private voterSvc: VoterService, private matDialog: MatDialog, private matSnackBar: MatSnackBar) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
    };
  }

  getObjectKeys(obj: Object) {
    return obj ? Object.keys(obj) : null;
  }

  onAccept(voter: any) {
    const confirm = this.matDialog.open(ConfirmComponent, {
      data: {
        title: 'Confirm Action',
        body: 'Are you sure? This will resolve multiple data entry.',
        yesBtn: 'YES',
        noBtn: 'CANCEL'
      },
      width: '364px'
    });

    confirm.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.postData(voter);
      }
    });
  }

  postData(v: any) {
    const token = this.hashSvc.getItem('auth_token') as string;

    const voter = {
      id: v.id,
      firstname: v.firstname,
      lastname: v.lastname,
      middle: v.middle,
      dob: v.dob,
      address: v.address,
      precinct: v.precinct,
      category: v.category,
      brgy: v.brgy,
      top: v.top ?? null,
      coordinator: v.coordinator ?? null,
      leader: v.leader ?? null,
      userid: this.user.id,
      ref_table: v.ref_table
    };

    const postData = {
      toEncode: voter,
      user: this.user,
      token: token,
    };

    this.voterSvc.resolveMultipleEntry(postData)
      .subscribe({
        next: (response: IServerResponse) => {
          if (response.status == 1) {
            this.matSnackBar.open(response.message, 'OK', {duration: 3000});
          }
          
          this.notifyParentComponent();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        }
      })
    
  }

  notifyParentComponent() {
    this.notifyParent.emit(1);
  }

 /*  getMultipleEntries() {
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getMultipleEntries(token).subscribe({
      next: (response: IServerResponse) => {
        this.dataChild = response.data;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    })
  } */
}
