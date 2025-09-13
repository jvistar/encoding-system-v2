import { AfterViewInit, Component, ElementRef, Input, OnChanges, Signal, SimpleChanges, ViewChild } from '@angular/core';
import { ExcelImportService } from '../../../shared/services/excel-import.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Ivoter } from '../../../shared/models/ivoter';

@Component({
  selector: 'app-import-voters',
  standalone: true,
  imports: [MatTableModule, MatIconModule, MatButtonModule, MatPaginatorModule],
  templateUrl: './import-voters.component.html',
  styleUrl: './import-voters.component.scss'
})
export class ImportVotersComponent implements OnChanges {
  displayedColumns: string[] = ['lastname', 'firstname', 'mi', 'brgy', 'address', 'precinct', 'actions'];
  @ViewChild(MatPaginator) paginator: MatPaginator | null = null;
  @Input() dataChild: any;//MatTableDataSource<any[]>  = new MatTableDataSource();

  voters: MatTableDataSource<Ivoter[]>  = new MatTableDataSource();

  dataLength: number = 0;

  constructor() { 
  }

  ngOnChanges() {
    if (this.dataChild) {
      this.voters = new MatTableDataSource();
      this.voters = new MatTableDataSource(this.dataChild);

      this.dataLength = this.voters.data.length;

      if (this.paginator) {
        this.voters.paginator = this.paginator;
        this.paginator._changePageSize(this.paginator.pageSize);
      }
    }
  }
}