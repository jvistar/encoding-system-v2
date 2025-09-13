import { Component, OnInit, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { HistoryService } from '../../shared/services/history.service';
import { HashService } from '../../shared/services/hash.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { DatePipe } from '@angular/common';
import { Iuser } from '../../shared/models/iuser';
import { LowercaseFirstPipe } from '../../shared/pipe/lowercase-first.pipe';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, MatPaginatorModule, MatTableModule, DatePipe, LowercaseFirstPipe],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss'
})
export class HistoryComponent implements OnInit  {
  displayedColumns: string[] = ['actions'];
  history: any;
  resultsLength = 0;

  user: Iuser;

  @ViewChild(MatPaginator) paginator: MatPaginator | undefined;
  constructor(private historySvc: HistoryService, private hashSvc: HashService) {
    this.history = new MatTableDataSource();

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
    };

    
  }

  ngOnInit(): void {
    this.getHistoryByUser();
  }

  getHistoryByUser() {
    const token = this.hashSvc.getItem('auth_token') as string;

    const getData = {
      token: token,
      user: this.user
    };

    this.historySvc.getHistoryByUser(getData).subscribe({
      next:(response: IServerResponse) => {
        this.history = new MatTableDataSource(response.data);
        this.resultsLength = response.data.length;
        this.history.paginator = this.paginator;

        console.log(response);
      },
      error: (error: any) => {
        console.error(error)
      }
    })
  }

}
