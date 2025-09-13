import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AsyncPipe, Location } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { HashService } from '../../shared/services/hash.service';
import { Iuser } from '../../shared/models/iuser';
import { BarangayService } from '../../shared/services/barangay.service';
import { VoterService } from '../../shared/services/voter.service';
import { LoadingService } from '../../shared/services/loading.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { debounceTime, distinctUntilChanged, map, Observable, of, startWith, Subject } from 'rxjs';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SpinnerService } from '../../shared/services/spinner.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmComponent } from '../../shared/modal/confirm/confirm.component';

@Component({
  selector: 'app-voters-assignment',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    AsyncPipe,
    MatSnackBarModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './voters-assignment.component.html',
  styleUrl: './voters-assignment.component.scss',
})
export class VotersAssignmentComponent implements OnInit, AfterViewInit {
  search: FormControl = new FormControl(null);
  barangays: any[] = [];
  unassignedVoters: any[] = [];
  assignedVoters: any[] = [];

  filteredVotersByBrgy: any[] = [];
  originalfilteredVotersByBrgy: any[] = [];

  categoryMapping = [
    {id: 0, name: 'Category', sub: [
      {id: 1, name: 'Top Coordinator'},
      {id: 2, name: 'Coordinator'},
      {id: 3, name: 'Family Leader'},
      {id: 4, name: 'Member'},
    ]},    
    {id: 0, name: 'Member', sub: [
      {id: 5, name: 'Top Direct'},
      {id: 6, name: 'Coordinator Direct'}
    ]},
  ];
  selectedCatId: number = 0;
  selectedBrgyId: number = 0;

  topCoordinators: any[] = [];
  coordinators: any[] = [];
  leaders: any[] = [];

  filteredTopCoordinatorsByBrgy: Observable<any[]> = new Observable<any>;
  filteredCoordinatorsByBrgy: Observable<any[]> = new Observable<any>;
  filteredLeadersByBrgy: Observable<any[]> = new Observable<any>;
  
  form: FormGroup;

  searchSubject = new Subject<string>();
  isLoading = false;
  constructor(private location: Location, 
    private barangaySvc: BarangayService,
    private votersSvc: VoterService,
    private cdrRef: ChangeDetectorRef,
    private matSnackBar: MatSnackBar,
    private fb: FormBuilder,
    public spinnerSvc: SpinnerService,
    private matDialog: MatDialog,
    private hashSvc: HashService) {

      this.form = this.fb.group({
        category: [null, [Validators.required]],
        head: [null, Validators.required],
      });

  }

  ngAfterViewInit(): void {
    this.cdrRef.detectChanges();
  }

  ngOnInit() {
    this.searchSubject.pipe(
      debounceTime(300), // Adjust time as needed (300ms recommended)
      distinctUntilChanged()
    ).subscribe(filterValue => {
      this.filterVoters(filterValue);
    });
    
    this.reset();
  }

  reset() {
    this.getAllBarangays();
    this.getUnassignedVoters();
    this.getTopCoordinators();
    this.getCoordinators();
    this.getLeaders();
    this.form.reset();

    this.selectedCatId = 0;
    this.selectedBrgyId = 0;
    this.filteredVotersByBrgy = [];
    this.assignedVoters = [];

  }
  
  back() {
    this.location.back();
  }

  getUnassignedVoters() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;

    this.votersSvc.getUnassignedVoters(token)
      .subscribe({
        next: (response) => {
          this.unassignedVoters = response.data;
          this.spinnerSvc.hide();
        },
        error: (error) => {
          console.error(error);
          this.spinnerSvc.hide();
        }
      });
  }

  getAllBarangays() {
    this.barangaySvc.getAllBarangays().subscribe({
      next: (response) => {
        this.barangays = response.data
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  onBarangayChange(e: MatSelectChange) {
    this.selectedBrgyId = e.value;
    this.filteredVotersByBrgy = this.unassignedVoters.filter(voter => voter.brgy == this.selectedBrgyId);
    this.originalfilteredVotersByBrgy = [...this.filteredVotersByBrgy];


    this.filteredTopCoordinatorsByBrgy = of(
      this.topCoordinators.filter((top: any) => top.brgy == this.selectedBrgyId)
    );

    this.filteredCoordinatorsByBrgy = of(
      this.coordinators.filter((coor: any) => coor.brgy == this.selectedBrgyId)
    );

    this.filteredLeadersByBrgy = of(
      this.leaders.filter((leader: any) => leader.brgy == this.selectedBrgyId)
    );
  }

  displayTop(top: any): string {
    return top ? `${top.lastname}, ${top.firstname} ${top.middle ? top.middle: ''}` : '';
  }

  displayCoor(coor: any): string {
    return coor ? `${coor.lastname}, ${coor.firstname} ${coor.middle ? coor.middle: ''}` : '';
  }

  displayLeader(leader: any): string {
    return leader ? `${leader.lastname}, ${leader.firstname} ${leader.middle ? leader.middle: ''}` : '';
  }

  filterTopCoordinators(event: any) {
    const searchTerm = event.value;
      if (!searchTerm) {
        this.filteredTopCoordinatorsByBrgy = of(
          this.topCoordinators.filter((top: any) => top.brgy == this.selectedBrgyId)
        );
        return;
      }

      this.filteredTopCoordinatorsByBrgy = of(
        this.topCoordinators.filter((top: any) => {
          return top.brgy == this.selectedBrgyId &&
          (top.lastname.toLowerCase().startsWith(searchTerm.toLowerCase()) ||
            top.firstname.toLowerCase().startsWith(searchTerm.toLowerCase()))
        })
      );
  }

  filterCoordinators(event: any) {
    const searchTerm = event.value;
      if (!searchTerm) {
        this.filteredCoordinatorsByBrgy = of(
          this.coordinators.filter((coor: any) => coor.brgy == this.selectedBrgyId)
        );
        return;
      }

      this.filteredCoordinatorsByBrgy = of(
        this.coordinators.filter((coor: any) => {
          return coor.brgy == this.selectedBrgyId &&
          (coor.lastname.toLowerCase().startsWith(searchTerm.toLowerCase()) ||
            coor.firstname.toLowerCase().startsWith(searchTerm.toLowerCase()))
        })
      );
  }

  filterLeaders(event: any) {
    const searchTerm = event.value;
      if (!searchTerm) {
        this.filteredLeadersByBrgy = of(
          this.leaders.filter((leader: any) => leader.brgy == this.selectedBrgyId)
        );
        return;
      }

      this.filteredLeadersByBrgy = of(
        this.leaders.filter((leader: any) => {
          return leader.brgy == this.selectedBrgyId &&
          (leader.lastname.toLowerCase().startsWith(searchTerm.toLowerCase()) ||
            leader.firstname.toLowerCase().startsWith(searchTerm.toLowerCase()))
        })
      );
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.searchSubject.next(filterValue); // Send value to Subject
  }

  filterVoters(searchTerm: any) {
    this.filteredVotersByBrgy = this.originalfilteredVotersByBrgy.filter(voter =>
      voter.lastname.toLowerCase().startsWith(searchTerm) ||
      voter.firstname.toLowerCase().startsWith(searchTerm)
    );
  }

  onSelectCategory(event: MatSelectChange ) {
    this.selectedCatId = parseInt(event.value);

    const head = this.form.get('head');

    head?.setValue(null);

    if (this.selectedCatId === 2 || this.selectedCatId === 3 || this.selectedCatId === 4 || this.selectedCatId === 5 || this.selectedCatId === 6) {
      head?.setValidators([Validators.required]);
    } else {
      head?.clearValidators();
    }
    head?.updateValueAndValidity();

    this.cdrRef.detectChanges();
  }

  getTopCoordinators() {
      const token = this.hashSvc.getItem('auth_token') as string;
      this.votersSvc.getTopCoordinators(token).subscribe({
        next: (response: IServerResponse) => {
          this.topCoordinators = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        },
      });
    }
  
    getCoordinators() {
      const token = this.hashSvc.getItem('auth_token') as string;
      this.votersSvc.getCoordinators(token).subscribe({
        next: (response: IServerResponse) => {
          this.coordinators = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        },
      });
    }
  
    getLeaders() {
      const token = this.hashSvc.getItem('auth_token') as string;
      this.votersSvc.getLeaders(token).subscribe({
        next: (response: IServerResponse) => {
          this.leaders = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        },
      });
    }

    onAssignedVoter(voter: any) {
      const index = this.filteredVotersByBrgy.indexOf(voter);
      if (index !== -1) {
        this.filteredVotersByBrgy.splice(index, 1);
        setTimeout(() => {
          const exists = this.assignedVoters.some(
            (assigned) => assigned.id === voter.id && assigned.lastname === voter.lastname && assigned.firstname === voter.firstname
          );
    
          if (!exists) {
            this.assignedVoters.push(voter);
            this.assignedVoters.sort((a, b) => a.lastname.localeCompare(b.lastname));
          }
        }, 200); 
      }
    }

    onRemoveAssignedVoter(voter: any) {
      const index = this.assignedVoters.indexOf(voter);
      if (index !== -1) {
        this.assignedVoters.splice(index, 1);
        setTimeout(() => {
          const exists = this.filteredVotersByBrgy.some(
            (v) => v.id === voter.id && v.lastname === voter.lastname && v.firstname === voter.firstname
          );
    
          if (!exists) {
            this.filteredVotersByBrgy.push(voter);
            this.filteredVotersByBrgy.sort((a, b) => a.lastname.localeCompare(b.lastname));
          }
        }, 200); 
      }
    }

    onSaveAssignedVoters() {
      if (this.form.invalid) {
        this.matSnackBar.open('Please fill up the required fields', 'OK', {duration: 3000});
        return;
      }

      if (this.assignedVoters.length < 1) {
        this.matSnackBar.open('Please select voters to assign', 'OK', {duration: 3000});
        return;
      }
      
      const token = this.hashSvc.getItem('auth_token') as string;
      const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
      const head = this.form.get('head')?.value;
      const voters = this.assignedVoters.map((voter: any) => {
        if (this.selectedCatId == 4) {
          // member
          const leaderId = head.id;
          const coorId = head.coordinator;
          const topCoorId = head.top
    
          voter.category = this.selectedCatId;
          voter.leader = leaderId;
          voter.coordinator = coorId;
          voter.top = topCoorId;
          voter.assigned = 1;
          voter.userid = userInfo.id;

          delete voter.created_at;
          delete voter.updated_at;

        }  else if (this.selectedCatId == 3 || this.selectedCatId == 6) {
          // leader
          const coorId = head.id;
          const topCoorId = head.top
    
          voter.category = this.selectedCatId;
          voter.leader = null;
          voter.coordinator = coorId;
          voter.top = topCoorId;
          voter.assigned = 1;
          voter.userid = userInfo.id;

          delete voter.created_at;
          delete voter.updated_at;
        } else if (this.selectedCatId == 2 || this.selectedCatId == 5) {
          // coordinator
          const topCoorId = head.id;
    
          voter.category = this.selectedCatId;
          voter.leader = null;
          voter.coordinator = null;
          voter.top = topCoorId;
          voter.assigned = 1;
          voter.userid = userInfo.id;

          delete voter.created_at;
          delete voter.updated_at;
        } else {
          voter.category = this.selectedCatId;
          voter.leader = null;
          voter.coordinator = null;
          voter.top = null;
          voter.assigned = 1;
          voter.userid = userInfo.id;

          delete voter.created_at;
          delete voter.updated_at;
        }

        return voter;
      });

      
      
      const postData = {
        token: token,
        payLoad: {
          user: userInfo,
          data: voters,
        }
      };

      console.log(postData);
      this.saveAssignedVoters(postData);
    }

    saveAssignedVoters(postData: any) {
      const confirm = this.matDialog.open(ConfirmComponent, {
        data: {
          title: 'Confirm',
          body: 'Are you sure you want to assign these voters?',
          yesBtn: 'YES',
          noBtn: 'NO',
        }
      });

      confirm.afterClosed().subscribe((result) => {
        if (result == 1) {
          this.spinnerSvc.show();
          this.votersSvc.assignImportedVoters(postData).subscribe({
            next: (response: IServerResponse) => {
              this.matSnackBar.open(response.message, 'OK', {duration: 3000});
              this.reset();
              this.spinnerSvc.hide();
            },
            error: (error: HttpErrorResponse) => {
              console.error(error);
              this.spinnerSvc.hide();
            },
          });
        }
      });
    } 
}

