import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SpinnerService } from '../../shared/services/spinner.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AsyncPipe, UpperCasePipe } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { VoterService } from '../../shared/services/voter.service';
import { HashService } from '../../shared/services/hash.service';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Iuser } from '../../shared/models/iuser';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmComponent } from '../../shared/modal/confirm/confirm.component';
import { EditImportedVoterComponent } from './edit-imported-voter/edit-imported-voter.component';
import { BarangayService } from '../../shared/services/barangay.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ConfirmAlreadyEncodedComponent } from './confirm-already-encoded/confirm-already-encoded.component';

@Component({
  selector: 'app-imported-voters',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatPaginatorModule,
    MatMenuModule,
    MatButtonModule,
    MatTooltipModule,
    MatSlideToggleModule,
    AsyncPipe
  ],
  templateUrl: './imported-voters.component.html',
  styleUrl: './imported-voters.component.scss'
})
export class ImportedVotersComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = ['action', 'id', 'name', 'address', 'precinct', 'brgy', 'status'];

  originalSource = new MatTableDataSource();
  unassignedVoters = new MatTableDataSource();
  originalUnassignedVoters: any = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator | undefined;

  barangays: any = [];
  selectedBrgyName: string = "All Barangay";
  constructor(
    public spinnerSvc: SpinnerService, 
    private votersSvc: VoterService, 
    private hashSvc: HashService,
    private matSnackBar: MatSnackBar,
    private matDialog: MatDialog,
    private brgySvc: BarangayService
  ) {}
  
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }
  
  ngOnInit(): void {
    this.getUnassignedVoters();
    this.getAllBarangays();    
  }

  getUnassignedVoters() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;

    this.votersSvc.getUnassignedVoters(token)
      .subscribe({
        next: (response: any) => {
          this.originalSource = new MatTableDataSource(response.data);
          this.originalUnassignedVoters = response.data;
          this.unassignedVoters.paginator = this.paginator ?? null;      
          
          this.toggleShowEncoded({checked: false});
          
          this.spinnerSvc.hide();
        },
        error: (error) => {
          console.error(error);
          this.spinnerSvc.hide();
        }
      });
  }

  getAllBarangays() {
    this.brgySvc.getAllBarangays().subscribe({
      next: (response) => {
        this.barangays = response.data;
      },
      error: (error) => {
        console.error(error);
        
      }
    });
  }

  applyFilter(e: any) {
    const filterValue = (e.target as HTMLInputElement).value.trim().toLowerCase();
    
    this.unassignedVoters.filterPredicate = (data: any, filter: string) => {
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
  
    this.unassignedVoters.filter = filterValue;
  }

  onFilterByBrgy(brgy: any) {
    this.selectedBrgyName = brgy ? brgy.name : "";

    if (brgy == null) {
      this.selectedBrgyName = "All Barangay";

      this.unassignedVoters.data = this.originalUnassignedVoters;
    } else {
      this.selectedBrgyName = brgy.name;
    
      const origUnassignedVoters = this.originalUnassignedVoters;
      const filteredUnassignedVotersByBrgy = origUnassignedVoters.filter((v: any) => v.brgy == brgy.id);

      console.log(filteredUnassignedVotersByBrgy);
      
    
      this.unassignedVoters.data = filteredUnassignedVotersByBrgy;
    }
  }

  onDeleteImportedVoter(voter: any) {
    const confirm = this.matDialog.open(ConfirmComponent, {
      width: '450px',
      data: {
        title: 'Confirm Delete',
        body: 'Are you sure you want to delete this record? Action cannot be undone.',
        yesBtn: 'CONFIRM',
        noBtn: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.deleteImportedVoter(voter);
      }
    });
  }

  deleteImportedVoter(voter: any) {
    const token = this.hashSvc.getItem('auth_token') as string;
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    
    const postData = {
      token: token,
      payLoad: {
        userId: userInfo.id,
        data: voter
      }
    };

    this.votersSvc.deleteImportedVoter(postData)
      .subscribe({
        next: (response: any) => {
          this.matSnackBar.open(response.message, 'OK', {duration: 3000});
          this.getUnassignedVoters();
        },
        error: (error) => {
          console.error(error);
        }
      });
  }

  onSetAlreadyEncoded(voter: any) {
    this.matDialog.open(ConfirmAlreadyEncodedComponent, {
      width: '350px',
      data: voter,
      disableClose: true
    }).afterClosed().subscribe((response: boolean) => {
      if (response) {
        this.getUnassignedVoters();
      }
    })

    /* const confirm = this.matDialog.open(ConfirmComponent, {
      width: '450px',
      data: {
        title: 'System Confirm',
        body: 'This record is already encoded?',
        yesBtn: 'YES',
        noBtn: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.setAlreadyEncoded(voter);
      }
    }); */
  }

  openEdit(voter: any) {
    this.matDialog.open(EditImportedVoterComponent, {
      width: '764px',
      data: voter,
      disableClose: true
    }).afterClosed().subscribe(() => {
      this.getUnassignedVoters();
    });
  }

  toggleShowEncoded(e: any) {
    const orig = this.originalSource.data;
    if (e.checked) {
      const encoded = this.findEncodedVoters(orig, 1);
      this.unassignedVoters.data = encoded;
    } else {
      const notYetEncoded = this.findEncodedVoters(orig, 0);
      this.unassignedVoters.data = notYetEncoded;
    }
    
  }

  findEncodedVoters(voters: any[], n: number): any[] {
    const encoded = new Set<any>();

    voters.forEach((voter) => {
        if (voter.assigned == n) {
            encoded.add(voter);
        }
    });

    return Array.from(encoded);
}
}
