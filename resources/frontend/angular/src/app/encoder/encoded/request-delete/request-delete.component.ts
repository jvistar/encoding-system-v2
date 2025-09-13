import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Iuser } from '../../../shared/models/iuser';
import { HashService } from '../../../shared/services/hash.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VoterService } from '../../../shared/services/voter.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-request-delete',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './request-delete.component.html',
  styleUrl: './request-delete.component.scss'
})
export class RequestDeleteComponent implements OnInit {
  frmReason: FormGroup;

  constructor(@Inject(MAT_DIALOG_DATA) private data: any, private hashSvc: HashService,
  private fb: FormBuilder, private matSnackBar: MatSnackBar, private voterSvc: VoterService, 
  private matDialogRef: MatDialogRef<RequestDeleteComponent>) {
    this.frmReason = this.fb.group({
      voterid: this.data.voterid,
      reason: [null, Validators.required],
      status: 0
    });
  }

  ngOnInit(): void {
    
  }

  onSendRequest() {
    const data = this.frmReason.value;
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      token: token,
      payLoad: {
        user: userInfo,
        data: data
      }
    }
    
    if (this.frmReason.invalid) {
      this.matSnackBar.open("Don't leave reason field empty.", '', {duration: 3000});
      return;
    }

    this.voterSvc.requestDelete(postData).subscribe({
      next: (response: IServerResponse) => {
        this.matSnackBar.open(response.message, 'OK', {duration: 3000});

        this.matDialogRef.close(1);
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        
      }
    });
  }

}
