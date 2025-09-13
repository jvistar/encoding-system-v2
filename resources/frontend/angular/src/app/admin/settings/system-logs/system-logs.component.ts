import { Component, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { HistoryService } from '../../../shared/services/history.service';
import { HashService } from '../../../shared/services/hash.service';
import { Iuser } from '../../../shared/models/iuser';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { DatePipe, JsonPipe } from '@angular/common';
import { LowercaseFirstPipe } from '../../../shared/pipe/lowercase-first.pipe';

@Component({
  selector: 'app-system-logs',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    DatePipe, LowercaseFirstPipe,
  ],
  templateUrl: './system-logs.component.html',
  styleUrl: './system-logs.component.scss'
})
export class SystemLogsComponent {
  displayedColumns: string[] = ['actions'];
  user: Iuser;
  history: any;

  resultsLength = 0;
  @ViewChild(MatPaginator) paginator: MatPaginator | undefined;
  
  constructor(private historySvc: HistoryService, private hashSvc: HashService) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
    };

    this.getHistory();
  }

  getHistory() {
    const token = this.hashSvc.getItem('auth_token') as string;


    this.historySvc.getHistory(token).subscribe({
      next:(response: IServerResponse) => {
        this.history = new MatTableDataSource(response.data);
        this.resultsLength = response.data.length;
        this.history.paginator = this.paginator;
      },
      error: (error: any) => {
        console.error(error)
      }
    })
  }
}
