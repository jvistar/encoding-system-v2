import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { HashService } from '../../../shared/services/hash.service';
import { Iuser } from '../../../shared/models/iuser';
import { VoterService } from '../../../shared/services/voter.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-review-delete',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './review-delete.component.html',
  styleUrl: './review-delete.component.scss'
})
export class ReviewDeleteComponent {

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, 
  private voterSvc: VoterService, private matSnackBar: MatSnackBar,
  private matDialogRef: MatDialogRef<ReviewDeleteComponent>,
  private hashSvc: HashService) {}

  onDelete(r: boolean) {
    const token = this.hashSvc.getItem('auth_token') as string;
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    const postData = {
      token: token,
      payLoad: {
        user: userInfo,
        id: this.data.id,
        voterid: this.data.voterid,
        firstname: this.data.firstname,
        lastname: this.data.lastname,
        confirm: r,
        reason: r ? this.data.body : ''
      }
    };

    console.log(postData);

    //return;

    this.voterSvc.processDeleteRequest(postData).subscribe({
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
