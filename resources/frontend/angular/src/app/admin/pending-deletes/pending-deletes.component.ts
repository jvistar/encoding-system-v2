import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Ivoter } from '../../shared/models/ivoter';
import { VoterService } from '../../shared/services/voter.service';
import { HashService } from '../../shared/services/hash.service';
import { MatDialog } from '@angular/material/dialog';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { ReviewDeleteComponent } from './review-delete/review-delete.component';
import { SpinnerService } from '../../shared/services/spinner.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-pending-deletes',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule,
    MatPaginatorModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    AsyncPipe,
  ],
  templateUrl: './pending-deletes.component.html',
  styleUrl: './pending-deletes.component.scss'
})
export class PendingDeletesComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'mi', 'category', 'brgy', 'action'];
  pendingDeleteList: MatTableDataSource<Ivoter> = new MatTableDataSource();

  constructor(
    private voterSvc: VoterService,
    public spinnerSvc: SpinnerService, 
    private hashSvc: HashService, 
    private matDialog: MatDialog) {}
  
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }
 
  ngOnInit(): void {
    this.getPendingDeleteList();
  }

  getPendingDeleteList() {
    this.spinnerSvc.show();
      const token = this.hashSvc.getItem('auth_token') as string;
      this.voterSvc.getPendingDeleteList(token).subscribe({
        next: (response: IServerResponse) => {
          this.pendingDeleteList = new MatTableDataSource<Ivoter>(response.data);
          this.spinnerSvc.hide();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.spinnerSvc.hide();
        }
      });
    }

  reviewDelete(row: any) {
    this.matDialog.open(ReviewDeleteComponent, {
      width: '400px',
      data: {
        id: row.id,
        voterid: row.voterid,
        firstname: row.firstname,
        lastname: row.lastname,
        body: row.reason,
      },
      disableClose: true
    }).afterClosed().subscribe(() => {
      this.getPendingDeleteList();
    });
  }
  
}
