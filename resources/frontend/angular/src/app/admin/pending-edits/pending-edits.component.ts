import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { VoterService } from '../../shared/services/voter.service';
import { Ivoter } from '../../shared/models/ivoter';
import { HashService } from '../../shared/services/hash.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { ReviewComponent } from './review/review.component';
import { firstValueFrom } from 'rxjs';
import { SpinnerService } from '../../shared/services/spinner.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-pending-edits',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule,
    MatPaginatorModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    AsyncPipe
  ],
  templateUrl: './pending-edits.component.html',
  styleUrl: './pending-edits.component.scss'
})
export class PendingEditsComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'mi', 'category', 'brgy', 'actions'];
  pendingEditList: MatTableDataSource<Ivoter> = new MatTableDataSource();

  constructor(
    private voterSvc: VoterService, 
    public spinnerSvc: SpinnerService, 
    private hashSvc: HashService, 
    private matDialog: MatDialog) {}

  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }

  ngOnInit(): void {
    this.getPendingEditList();
  }

  getPendingEditList() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getPendingEditList(token).subscribe({
      next: (response: IServerResponse) => {
        console.log(response.data);
        this.pendingEditList = new MatTableDataSource<Ivoter>(response.data);
        
        this.spinnerSvc.hide();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.spinnerSvc.hide();
      }
    });
  }

  async reviewEdit(row: any) {
    const token = this.hashSvc.getItem('auth_token') as string;
    const voterId = row.voterid;

    const payLoad = {
      token: token,
      voterId: voterId
    };

    try {
      const response = await firstValueFrom(this.voterSvc.getOriginalDataById(payLoad));

      this.matDialog.open(ReviewComponent, {
          width: '620px',
          data: {
              original: response.data,
              request: row
          },
          disableClose: true
      }).afterClosed().subscribe(() => {
        this.getPendingEditList();
      });
    } catch (error) {
        console.error(error);
    }
  }

}
