import { Component, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { BarangayService } from '../../../shared/services/barangay.service';
import { SpinnerService } from '../../../shared/services/spinner.service';
import { HashService } from '../../../shared/services/hash.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { EditBrgyComponent } from './edit-brgy/edit-brgy.component';

@Component({
  selector: 'app-barangay',
  standalone: true,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatTooltipModule
  ],
  templateUrl: './barangay.component.html',
  styleUrl: './barangay.component.scss'
})
export class BarangayComponent implements OnInit{
  displayedColumns: string[] = ['name', 'target', 'population', 'assigned', 'actions'];
  brgys: MatTableDataSource<any> = new MatTableDataSource<any>();
  @ViewChild(MatPaginator) paginator: MatPaginator | null = null;
  dataLength: number = 0;
   
  constructor(private brgyService: BarangayService, public spinnerSvc: SpinnerService, 
    private hashSvc: HashService, private matDialog: MatDialog) {}

  ngOnInit(): void {
    this.getBrgysListAssigned();
  }

  getBrgysListAssigned() {
    this.spinnerSvc.show();

    const token = this.hashSvc.getItem('auth_token') as string;
    
    this.brgyService.getBrgysListAssigned(token)
      .subscribe({
        next: (response: IServerResponse) => {
          this.brgys = new MatTableDataSource<any>(response.data);
          this.dataLength = this.brgys.data.length;

          if (this.paginator) {
            this.brgys.paginator = this.paginator;
            this.paginator._changePageSize(this.paginator.pageSize);
          }

          this.spinnerSvc.hide();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.spinnerSvc.hide();
        }
      })
  }

  editBrgy(row: any) {
     const dialog = this.matDialog.open(EditBrgyComponent, {
      data: row,
      width: '550px',
      disableClose: true
     });

     dialog.afterClosed().subscribe(() => {
      this.getBrgysListAssigned();
     });
  }
}
