import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { BarangayService } from '../../../shared/services/barangay.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { IBarangay } from '../../../shared/models/ibarangay';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Ivoter } from '../../../shared/models/ivoter';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { DateAdapter, MatNativeDateModule } from '@angular/material/core';
import { Observable, tap } from 'rxjs';
import { HashService } from '../../../shared/services/hash.service';
import { VoterService } from '../../../shared/services/voter.service';
import { DatePipe } from '@angular/common';
import { Iuser } from '../../../shared/models/iuser';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmComponent } from '../../../shared/modal/confirm/confirm.component';

@Component({
  selector: 'app-request-edit',
  standalone: true,
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    MatDatepickerModule
  ],
  templateUrl: './request-edit.component.html',
  styleUrl: './request-edit.component.scss',
  providers: [DatePipe]
})
export class RequestEditComponent implements OnInit {
  selectedCatId: number = 4;
  frmVoter: FormGroup;

  barangays: IBarangay[] = [];
  selectedBrgy: string = '';
  selectedBrgyId: number = 0;

  topCoordinators: Ivoter[] = [];
  coordinators: Ivoter[] = [];
  leaders: Ivoter[] = [];

  filteredTopCoordinatorsByBrgy: Ivoter[] = [];
  filteredCoordinatorsByBrgy: Ivoter[] = [];
  filteredLeadersByBrgy: Ivoter[] = [];

  filteredSearchedLeaders: Observable<Ivoter[]> = new Observable<Ivoter[]>();

  categoryMapping = [
    {id: 1, name: 'Top Coordinator'},
    {id: 2, name: 'Coordinator'},
    {id: 3, name: 'Family Leader'},
    {id: 4, name: 'Member'},
    {id: 5, name: 'Top Direct'},
    {id: 6, name: 'Coordinator'}
  ];

  categories = [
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

  constructor(private brgySvc: BarangayService, private fb: FormBuilder,
    private cdRef: ChangeDetectorRef, private hashSvc: HashService, private voterSvc: VoterService,
    private datePipe: DatePipe, private matSnackBar: MatSnackBar, private matDialogRef: MatDialogRef<RequestEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, private matDialog: MatDialog) {
    this.frmVoter = this.fb.group({
      id: null,
      brgy: [null, [Validators.required]],
      category: [null, [Validators.required]],
      head: [null],
      lastname: [null, [Validators.required]],
      firstname: [null, [Validators.required]],
      middle: [null],
      dob: [null],
      precinct: ['NA'],
      address: ['NA'],
    });
  }

  ngOnInit(): void {
    this.getAllBarangays();
    
    this.getTopCoordinators();
    this.getCoordinators();
    this.getLeaders();

    this.patchFrmVoter();
  }

  patchFrmVoter() {
    const data = this.data.data;

    this.frmVoter.patchValue({
      id: data.id,
      brgy: data.brgyid,
      category: data.categoryid,
      firstname: data.firstname,
      middle: data.middle,
      lastname: data.lastname,
      dob: new Date(data.dob) ,
      precinct: data.precinct,
      address: data.address
    });
  
    this.onBarangayChange(null, data.brgyid);
    this.onCategoryChange(null, data.categoryid);
  }

  get frmControl() {
    return this.frmVoter.controls;
  }

  getAllBarangays() {
    this.brgySvc.getAllBarangays().subscribe({
      next: (response: IServerResponse) => {
        this.barangays = response.data;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  getBarangayName(brgyId: number): string {
    const barangay = this.barangays.find((b) => b.id === brgyId);
    return barangay ? barangay.name : 'Unknown';
  }

  getTopCoordinators() {
    const token = this.hashSvc.getItem('auth_token') as string;
    const data = this.data.data;
    this.voterSvc.getTopCoordinators(token).subscribe({
      next: (response: IServerResponse) => {
        this.topCoordinators = response.data;

        this.filteredTopCoordinatorsByBrgy = this.topCoordinators.filter(
          (top) => top.brgy === this.selectedBrgyId
        );

        const topC = this.filteredTopCoordinatorsByBrgy.find((top: any) => {
          return top.id === data.topid
        });

        if (this.selectedCatId == 2 || this.selectedCatId == 5) {
          this.frmVoter.patchValue({
            head: topC
          });
        }

      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  getCoordinators() {
    const token = this.hashSvc.getItem('auth_token') as string;
    const data = this.data.data;
    this.voterSvc.getCoordinators(token).subscribe({
      next: (response: IServerResponse) => {
        this.coordinators = response.data;

        this.filteredCoordinatorsByBrgy = this.coordinators.filter(
          (coordinator) => coordinator.brgy === this.selectedBrgyId
        );

        const coor = this.filteredCoordinatorsByBrgy.find(
          (c) => c.id === data.coordinatorid
        );

        if (this.selectedCatId == 3 || this.selectedCatId == 6){
          this.frmVoter.patchValue({
            head: coor
          });
        }
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  getLeaders() {
    const token = this.hashSvc.getItem('auth_token') as string;
    const data = this.data.data;
    this.voterSvc.getLeaders(token).subscribe({
      next: (response: IServerResponse) => {
        this.leaders = response.data;

        this.filteredLeadersByBrgy = this.leaders.filter(
          (leaders) => leaders.brgy === this.selectedBrgyId
        );

        const famLeader = this.filteredLeadersByBrgy.find(
          (famL) => famL.id === data.leaderid
        );

        if (this.selectedCatId == 4){
          this.frmVoter.patchValue({
            head: famLeader
          });
        }
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  onBarangayChange(event: MatSelectChange | null, value: any) {
    if (event){
      this.selectedBrgyId = event.value;

      this.frmVoter.get('category')?.setValue(0);
      this.selectedCatId = 0;

      
    } else {
      this.selectedBrgyId = value;
    }
  }

  onCategoryChange(event: MatSelectChange | null, value: any) {
      if (event?.value) {
        this.frmVoter.get('head')?.setValue(null);
        this.selectedCatId = event.value;
      } else {
        this.selectedCatId = value;
      }

      if (this.selectedCatId == 2 || this.selectedCatId == 5) {
        this.filteredTopCoordinatorsByBrgy = this.topCoordinators.filter(
          (top) => top.brgy === this.selectedBrgyId
        );
      } else if (this.selectedCatId == 3 || this.selectedCatId == 6) {
        this.filteredCoordinatorsByBrgy = this.coordinators.filter(
          (coordinator) => coordinator.brgy === this.selectedBrgyId
        );
      } else if (this.selectedCatId == 4) {
        this.filteredLeadersByBrgy = this.leaders.filter(
          (leaders) => leaders.brgy === this.selectedBrgyId
        );
      }
  
      this.cdRef.detectChanges();
    }

    onDateChange(event: any) {
      if (!event.value) return;
  
      const date = new Date(event.value);
      const localDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()); // Removes timezone offset
  
      const formattedDate = this.datePipe.transform(localDate, 'yyyy-MM-dd');
  
      if (formattedDate) {
        this.frmVoter.patchValue({ dob: formattedDate });
      }
    }

    filterTopCoordinators(e: any | null) {
      const searchTerm = e.value;
      if (!searchTerm) {
        this.filteredTopCoordinatorsByBrgy = this.topCoordinators.filter(
          (top) => top.brgy === this.selectedBrgyId
        );
        return;
      }
    
      this.filteredTopCoordinatorsByBrgy = this.topCoordinators.filter(
        (top) =>
          top.brgy === this.selectedBrgyId &&
          (top.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
            top.firstname.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    filterCoordinators(e: any | null) {
      const searchTerm = e.value;
      if (!searchTerm) {
        this.filteredCoordinatorsByBrgy = this.coordinators.filter(
          (coordinator) => coordinator.brgy === this.selectedBrgyId
        );
        return;
      }
    
      this.filteredCoordinatorsByBrgy = this.coordinators.filter(
        (coordinator) =>
          coordinator.brgy === this.selectedBrgyId &&
          (coordinator.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
            coordinator.firstname.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    filterLeaders(e: any | null) {
      const searchTerm = e.value;
      if (!searchTerm) {
        this.filteredLeadersByBrgy = this.leaders.filter(
          (leader) => leader.brgy === this.selectedBrgyId
        );
        return;
      }
    
      this.filteredLeadersByBrgy = this.leaders.filter(
        (leader) =>
          leader.brgy === this.selectedBrgyId &&
          (leader.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
            leader.firstname.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    displayTopCoordinator(top: Ivoter | null): string {
      return top ? `${top.lastname}, ${top.firstname} ${top.middle ? top.middle + '.' : ''}` : '';
    }
    
    displayCoordinator(coordinator: Ivoter | null): string {
      return coordinator ? `${coordinator.lastname}, ${coordinator.firstname} ${coordinator.middle ? coordinator.middle + '.' : ''}` : '';
    }
    
    displayLeader(leader: Ivoter | null): string {
      return leader ? `${leader.lastname}, ${leader.firstname} ${leader.middle ? leader.middle + '.' : ''}` : '';
    }


  
  onEdit() {
    if (this.frmVoter.invalid) {
      this.matSnackBar.open(
        'Please do not leave required field/s empty',
        'OK',
        { duration: 3000 }
      );
      return;
    }

    if (this.data.request) {
      const confirm = this.matDialog.open(ConfirmComponent, {
        width: '370px',
        data: {
          title: 'Request Edit',
          body: 'Are you sure you want to request an edit for this record?',
          yesBtn: 'YES',
          noBtn: 'CANCEL'
        }
      });
    

    confirm.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.processVoterAssignment();
      }
      });
    } else {
      this.processVoterAssignment();
    }
  }

  processVoterAssignment() {
    const voter = this.frmVoter.value;
    let coordinatorId: any = null;
    let topCoordinatorId: any = null;
    let voterData: any;
    const request = this.data.request;

    const date = new Date(voter.dob);
    const localDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()); // Removes timezone offset

    const formattedDate = this.datePipe.transform(localDate, 'yyyy-MM-dd');

    voter.dob = formattedDate;

    if (this.selectedCatId == 4) {
      coordinatorId = this.leaders.find(
        (leader) => leader.id === voter.head.id
      )?.coordinator;
      topCoordinatorId = this.coordinators.find(
        (coordinator) => coordinator.id === coordinatorId
      )?.top;

      voterData = {
        id: voter.id,
        firstname: voter.firstname,
        middle: voter.middle,
        lastname: voter.lastname,
        dob: voter.dob,
        address: voter.address,
        precinct: voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        leader: voter.head.id,
        coordinator: coordinatorId,
        top: topCoordinatorId,
      };

    } else if (this.selectedCatId == 3 || this.selectedCatId == 6) {
      // leader
      topCoordinatorId = this.coordinators.find(
        (coordinator) => coordinator.id === voter.head.id
      )?.top;

      voterData = {
        id: voter.id,
        firstname: voter.firstname,
        middle: voter.middle,
        lastname: voter.lastname,
        dob: voter.dob,
        address: voter.address,
        precinct: voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        coordinator: voter.head.id,
        top: topCoordinatorId,
        leader: null
      };
    } else if (this.selectedCatId == 2 || this.selectedCatId == 5) {
      // coordinator
      voterData = {
        id: voter.id,
        firstname: voter.firstname,
        middle: voter.middle,
        lastname: voter.lastname,
        dob: voter.dob,
        address: voter.address,
        precinct: voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        top: voter.head.id,
        coordinator: null,
        leader: null,
      };
    } else {
      voterData = {
        id: voter.id,
        firstname: voter.firstname,
        middle: voter.middle,
        lastname: voter.lastname,
        dob: voter.dob,
        address: voter.address,
        precinct: voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        top: null,
        coordinator: null,
        leader: null
      };
    }

    if (request) {
      this.requestEdit(voterData);
    } else {
      this.onUpdateVoter(voterData);
    }
  }

  requestEdit(voterData: any) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      token: token,
      payLoad: {
        data: voterData,
        user: userInfo
      }
    };
    
    this.voterSvc.requestEdit(postData).subscribe({
      next: (response: IServerResponse) => {
        this.matSnackBar.open(response.message, 'OK', {duration: 3000});

        this.matDialogRef.close(1);
      },
      error: (error: HttpErrorResponse) => {
        this.matSnackBar.open(error.message, 'OK', {duration: 3000});
      }
    });
    
  }

  onUpdateVoter(voterData: any) {
    this.updateVoter(voterData, false);
    /* let hasSubMembers = [1, 2, 3, 5, 6].includes(voterData.category);
    let updateAsWell = false;
    if (hasSubMembers && voterData.brgy == 28) {
      const dialog = this.matDialog.open(ConfirmComponent, {
        width: '370px',
        data: {
          title: 'Confirm Update',
          body: `This voter's barangay has been changed. Do you want to update the barangay of all sub-members under this voter as well?`,
          yesBtn: 'YES',
          noBtn: 'NO'
        }
      });

      dialog.afterClosed().subscribe((response: number) => {
        if (response == 1) {
          updateAsWell = true;
          this.updateVoter(voterData, updateAsWell);
        } else {
          updateAsWell = false;
        } 
      });
    } */
  }

  updateVoter (voterData: any, updateAsWell: Boolean) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      token: token,
      payLoad: {
        updateAsWell: updateAsWell,
        data: voterData,
        user: userInfo
      }
    };
    
    this.voterSvc.updateVoterData(postData).subscribe({
      next: (response: IServerResponse) => {
        this.matSnackBar.open(response.message, 'OK', {duration: 3000});

        this.matDialogRef.close(1);
      },
      error: (error: HttpErrorResponse) => {
        this.matSnackBar.open(error.message, 'OK', {duration: 3000});
      }
    });
  }
} 
