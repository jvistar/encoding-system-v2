import { AfterViewInit, ChangeDetectorRef, Component, OnDestroy, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Router, RouterLink } from '@angular/router';
import { VoterService } from '../../shared/services/voter.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { Ivoter } from '../../shared/models/ivoter';
import { HashService } from '../../shared/services/hash.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Iuser } from '../../shared/models/iuser';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDialog } from '@angular/material/dialog';
import { RequestEditComponent } from './request-edit/request-edit.component';
import { MatMenuModule } from '@angular/material/menu';
import { RequestDeleteComponent } from './request-delete/request-delete.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ShowMessageComponent } from '../../shared/modal/show-message/show-message.component';
import { SpinnerService } from '../../shared/services/spinner.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';
import { AsyncPipe, CommonModule } from '@angular/common';
import { BarangayService } from '../../shared/services/barangay.service';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonToggle, MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'app-encoded',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatIconModule,
    MatPaginator,
    MatPaginatorModule,
    MatTableModule,
    MatButtonModule,
    MatTooltipModule,
    MatBadgeModule,
    MatMenuModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatSlideToggleModule,
    MatSelectModule,
    MatFormFieldModule,
    MatButtonToggleModule,
    AsyncPipe
  ],
  templateUrl: './encoded.component.html',
  styleUrl: './encoded.component.scss',
})
export class EncodedComponent implements AfterViewInit, OnDestroy {
  user: Iuser;
  displayedColumns2: string[] = ['actions', 'id', 'name', 'category', 'orphanedby', 'brgy'];
  orphanedList: MatTableDataSource<any> = new MatTableDataSource();
  displayedColumns: string[] = [
    'actions',
    'id',
    'name',
    'category',
    'precinct',
    'brgy',
    'encoded',
    'request',
  ];
  voters: any;

  resultsLength = 0;
  isLoadingResults = true;
  isRateLimitReached = false;

  barangays: any = [];
  originalSource = new MatTableDataSource();

  @ViewChild(MatPaginator) paginator: MatPaginator | undefined;
  @ViewChild('group', { static: false }) buttonToggleGroup!: MatButtonToggle;


  showOrphan: Boolean = false;

  constructor(
    private router: Router,
    private voterSvc: VoterService,
    private hashSvc: HashService,
    private matDialog: MatDialog,
    private matSnackBar: MatSnackBar,
    private brgySvc: BarangayService,
    public spinnerSvc: SpinnerService,
    private cdRef: ChangeDetectorRef
  ) {
    this.voters = new MatTableDataSource();

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
      level: userInfo.level,
    };
  }
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }

  ngAfterViewInit(): void {
    this.getVotersByBrgy();
    this.getAllBarangays();
    this.cdRef.detectChanges();
    
  }

  getAllBarangays() {
    this.brgySvc.getAllBarangays()
      .subscribe({
        next: (response: any) => {
          this.barangays = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          
        }
      });
  }


  getVotersByBrgy() { // getAllVoters
    this.spinnerSvc.show(); // Show spinner
    const token = this.hashSvc.getItem('auth_token') as string;
    
    this.voterSvc.getAllVoters(token).subscribe({
      next: (response: IServerResponse) => {
        const processedData = response.data.map((item: any) => {
          const [firstname = '', mi = '', lastname = ''] = item.username.split(',');

          return {
            ...item,
            userFn: firstname.trim(),
            userLn: lastname.trim(),
          };
        });

        this.originalSource = new MatTableDataSource(processedData);
        this.voters = new MatTableDataSource(processedData);

        this.resultsLength = response.data.length;
        this.voters.paginator = this.paginator;
        this.spinnerSvc.hide(); // Hide spinner
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.spinnerSvc.hide(); // Hide spinner
      },
    });
  }

  openEncode(): void {
    this.router.navigate([{ outlets: { encoder: ['encoding'] } }]);
  }

  request_delete(row: any) {
    if (row.request_edit_id) {
      this.matDialog.open(ShowMessageComponent, {
        data: {
          title: 'Delete Request Unavailable',
          body: 'Record pending edit cannot be deleted. Please wait for the edit to complete.',
          data: null,
          yesBtn: 'OK',
          hiddenNoBtn: true
        }
      });

      return;
    } 

    const voterid = row.id;

    this.matDialog.open(RequestDeleteComponent, {
      width: '350px',
      data: {
        voterid: voterid
      },
      disableClose: true
    }).afterClosed().subscribe((response: number) => {
      this.getVotersByBrgy();
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    
    if (!this.showOrphan) {
      this.voters.filterPredicate = (data: Ivoter, filter: string) => {
        const lowerFilter = filter.toLowerCase();
        const fullName1 = `${data.lastname} ${data.firstname}`.toLowerCase();
        const fullName2 = `${data.firstname} ${data.lastname}`.toLowerCase();
      
        return (
          data.lastname.toLowerCase().startsWith(lowerFilter) ||
          data.firstname.toLowerCase().startsWith(lowerFilter) ||
          fullName1.startsWith(lowerFilter) ||
          fullName2.startsWith(lowerFilter)
        );
      };

      this.voters.filter = filterValue;
    } else {
      this.orphanedList.filterPredicate = (data: Ivoter, filter: string) => {
        const lowerFilter = filter.toLowerCase();
        const fullName1 = `${data.lastname} ${data.firstname}`.toLowerCase();
        const fullName2 = `${data.firstname} ${data.lastname}`.toLowerCase();
      
        return (
          data.lastname.toLowerCase().startsWith(lowerFilter) ||
          data.firstname.toLowerCase().startsWith(lowerFilter) ||
          fullName1.startsWith(lowerFilter) ||
          fullName2.startsWith(lowerFilter)
        );
      };

      this.orphanedList.filter = filterValue;
    }
  }

  onSelectBrgy(e: any) {
    if (e.id == 0) {
      this.voters.data = this.originalSource.data;
      return;
    }

    console.log(this.originalSource.data);
    const voteers = this.originalSource.data;
    const selectedBrgyId = e.id;
    const filteredVotersByBrgy = voteers.filter((v: any) => v.brgyid == selectedBrgyId);

    this.voters.data = filteredVotersByBrgy;
  }

  toggleDuplicates(e: any) {
    const orig = this.originalSource.data;
    if (e.checked) {
      const duplicateVoters = this.findDuplicateVoters(orig);
      this.voters.data = duplicateVoters;
    } else {
      this.voters.data = orig;
    }
    
  }

  onToggleChange(e: any): void {
    const selectedValue = parseInt(e.value);
    const orig = this.originalSource.data;
  
    switch (selectedValue) {
      case 0:
        this.showOrphan = false;
        this.voters.data = orig;
        break;
      case 1:
        this.showOrphan = false;
        const duplicateVoters = this.findDuplicateVoters(orig);
        this.voters.data = duplicateVoters;
        break;
      case 2:
        this.showOrphan = true;
        this.getVotersWithMissingHeads();
        break;
      default:
        console.error('Unexpected value:', selectedValue);
    }
  }

  findDuplicateVoters(voters: any[]): any[] {
      const seen = new Map<string, any>();
      const duplicates = new Set<any>();

      voters.forEach((voter) => {
          const firstName = voter.firstname.toLowerCase().trim();
          const lastName = voter.lastname.toLowerCase().trim();
          const key = `${lastName}, ${firstName}`; // Ensuring proper lookup format

          if (seen.has(key)) {
              duplicates.add(seen.get(key)!); // Add the original voter
              duplicates.add(voter); // Add the duplicate voter
          } else {
              seen.set(key, voter);
          }
      });

      return Array.from(duplicates);
  }

  request_edit(row: any) {
    const request = true;

    if (row.request_delete_id) {
      this.matDialog.open(ShowMessageComponent, {
        data: {
          title: 'Edit Request Unavailable',
          body: 'Record pending deletion cannot be edited. Please wait for deletion to complete.',
          data: null,
          yesBtn: 'OK',
          hiddenNoBtn: true
        }
      });

      return;
    } 

    this.matDialog.open(RequestEditComponent, {
      width: '400px',
      data: {
        request: request,
        data: row
      },
      disableClose: true
    }).afterClosed().subscribe((response: any) => {
      if (this.showOrphan) {
        this.getVotersWithMissingHeads();
      } else {
        this.getVotersByBrgy();
      }
    });
  }

  onDirectEdit(row: any) {
    const request = false;

    this.matDialog.open(RequestEditComponent, {
      width: '400px',
      data: {
        request: request,
        data: row
      },
      disableClose: true
    }).afterClosed().subscribe((response: any) => {
      if (this.showOrphan) {
        this.getVotersWithMissingHeads();
      } else {
        this.getVotersByBrgy();
      }
    });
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
