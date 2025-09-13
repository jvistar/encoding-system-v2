import { AsyncPipe } from '@angular/common';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Ivoter } from '../../shared/models/ivoter';
import { VoterService } from '../../shared/services/voter.service';
import { HashService } from '../../shared/services/hash.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { SpinnerService } from '../../shared/services/spinner.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-orphaned-voters',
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
  templateUrl: './orphaned-voters.component.html',
  styleUrl: './orphaned-voters.component.scss'
})
export class OrphanedVotersComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = ['id', 'name', 'category', 'orphanedby', 'brgy'];
  orphanedList: MatTableDataSource<any> = new MatTableDataSource();

  @ViewChild(MatPaginator) paginator: MatPaginator | undefined;

  constructor(private voterSvc: VoterService, private hashSvc: HashService, public spinnerSvc: SpinnerService) {}
 
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }
  
  ngOnInit(): void {
    this.getVotersWithMissingHeads();
  }

  getVotersWithMissingHeads() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;

    this.voterSvc.getVotersWithMissingHeads(token).subscribe({
      next: (response: IServerResponse) => {
        this.orphanedList = new MatTableDataSource<any>(response.data);
        this.orphanedList.paginator = this.paginator ?? null;

        this.spinnerSvc.hide();
      },
      error: (error: HttpErrorResponse) => {
        console.log(error);
        this.spinnerSvc.hide();
        
      }
    })
  }


}
