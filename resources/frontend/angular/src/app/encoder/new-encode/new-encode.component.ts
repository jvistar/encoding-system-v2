import { AsyncPipe, CommonModule, DatePipe, Location } from '@angular/common';
import {
  AfterContentChecked,
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  NgZone,
  OnInit,
  signal,
} from '@angular/core';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_FORMATS, MAT_DATE_LOCALE, MatDateFormats, MatNativeDateModule } from '@angular/material/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatBadgeModule } from '@angular/material/badge';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IBarangay } from '../../shared/models/ibarangay';
import { BarangayService } from '../../shared/services/barangay.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { Ivoter } from '../../shared/models/ivoter';
import { HashService } from '../../shared/services/hash.service';
import { VoterService } from '../../shared/services/voter.service';
import { catchError, debounceTime, distinctUntilChanged, first, map, Observable, of, startWith, switchMap } from 'rxjs';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmComponent } from '../../shared/modal/confirm/confirm.component';
import { Iuser } from '../../shared/models/iuser';
import { ShowMessageComponent } from '../../shared/modal/show-message/show-message.component';
import { DuplicateListComponent } from './duplicate-list/duplicate-list.component';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
interface IVoterData {
  firstname: string;
  middle: string;
  lastname: string;
  address: string;
  dob: string;
  precinct: string;
  brgy: number;
  category: number;
  leader?: number;
  coordinator?: number;
  top?: number;
  assigned: 1;
  comelec?: boolean;
  recordId?: number;
}

export const MY_DATE_FORMATS: MatDateFormats = {
  parse: {
    dateInput: 'yyyy-MM-dd',
  },
  display: {
    dateInput: 'yyyy-MM-dd',
    monthYearLabel: 'MMM yyyy',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM yyyy',
  }
};

@Component({
  selector: 'app-new-encode',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    AsyncPipe,
    MatSnackBarModule,
    MatTableModule,
    MatTooltipModule,
    MatSidenavModule,
    MatBadgeModule,
    DuplicateListComponent,
    MatCheckboxModule,
    MatRadioModule
  ],
  templateUrl: './new-encode.component.html',
  styleUrl: './new-encode.component.scss',
  providers: [DatePipe, 
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS }
  ],
})
export class NewEncodeComponent implements OnInit, AfterContentChecked {
  [x: string]: any;
  user: Iuser;
  displayedColumns: string[] = [
    'name',
    'category',
    'brgy',
    'address',
    'precinct',
    'actions',
  ];

  displayedColumns2: string[] = ['name', 'action'];
  frmVoter: FormGroup;
  selectedCatId: number = 0;
  selectedIdOfHead: number = 0;
  selectedHead: any = null;

  barangays: IBarangay[] = [];
  selectedBrgy: string = '';
  selectedBrgyId: number = 0;

  topCoordinators: Ivoter[] = [];
  coordinators: Ivoter[] = [];
  leaders: Ivoter[] = [];
  topDirects: Ivoter[] = [];
  coorDirects: Ivoter[] = [];

  filteredTopCoordinatorsByBrgy: Ivoter[] = [];
  filteredCoordinatorsByBrgy: Ivoter[] = [];
  filteredLeadersByBrgy: Ivoter[] = [];
  filteredTopDirectsByBrgy: Ivoter[] = [];
  filteredCoorDirectsByBrgy: Ivoter[] = [];

  filteredSearchedLeaders: Observable<Ivoter[]> = new Observable<Ivoter[]>();
  filteredSearchedCoordinators: Observable<Ivoter[]> = new Observable<Ivoter[]>();
  filteredSearchedTopDirects: Observable<Ivoter[]> = new Observable<Ivoter[]>();
  filteredSearchedCoorDirects: Observable<Ivoter[]> = new Observable<Ivoter[]>();

  voters: MatTableDataSource<IVoterData> = new MatTableDataSource();
  categoryMapping: { [key: string]: string } = {
    '1': 'Top Coordinator',
    '2': 'Coordinator',
    '3': 'Family Leader',
    '4': 'Member',
    '5': 'Top Direct',
    '6': 'Coordinator Direct',
  };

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

  duplicateData: any;
  duplicate: number = 0;

  filteredVoters$: Observable<MatTableDataSource<IVoterData>> = new Observable();

  disableBrgy: boolean = false;
  guardian: boolean = false;

  ctrlOptions = new FormControl(null);
  ctrlOptions2 = new FormControl(null);

  constructor(
    private cdRef: ChangeDetectorRef,
    private location: Location,
    private datePipe: DatePipe,
    private fb: FormBuilder,
    private brgySvc: BarangayService,
    private hashSvc: HashService,
    private voterSvc: VoterService,
    private matSnackBar: MatSnackBar,
    private matDialog: MatDialog
  ) {

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
    };

    this.frmVoter = this.fb.group({
      brgy: [null, [Validators.required]],
      category: [null, [Validators.required]],
      head: [null],
      votersName: [null],
      lastname: [null],
      firstname: [null],
      middle: [null],
      address: ['NA', [Validators.required]],
      precinct: ['NA', [Validators.required]],
      dob: [new Date()],
      comelec: [false],
      guardian: [false]
    });

    this.initSearchComelecRecord();
  }

  initSearchComelecRecord() {
    const token = this.hashSvc.getItem('auth_token') as string;

    this.filteredVoters$ = this.ctrl['votersName'].valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(val => this.voterSvc.searchComelecRecord({ query: val, token: token, brgy: this.guardian ? '' : this.selectedBrgyId, guardian: this.guardian}).pipe(
        map(response => {
          return new MatTableDataSource<IVoterData>(response.data as IVoterData[]);
        }),
        catchError(error => {
          console.error('API Error:', error);
          return of(new MatTableDataSource<IVoterData>([]));
        })
      )),
      map(data => data || new MatTableDataSource<IVoterData>([]))
    );
  }

  initializeForm() {
    this.frmVoter = this.fb.group({
      brgy: [null, [Validators.required]],
      category: [null, [Validators.required]],
      head: [null],
      votersName: [null],
      lastname: [null, [Validators.required]],
      firstname: [null, [Validators.required]],
      middle: [null],
      address: ['NA', [Validators.required]],
      precinct: ['NA', [Validators.required]],
      dob: [new Date()],
      comelec: [false],
      guardian: [false]
    });
  }

  ngAfterContentChecked(): void {
    /* this.frmVoter.get('category')?.valueChanges.subscribe((categoryValue) => {
      const headControl = this.frmVoter.get('head');

      if (categoryValue === 2 || categoryValue === 3 || categoryValue === 4 || categoryValue === 5 || categoryValue === 6) {
        headControl?.setValidators([Validators.required]);
      } else {
        headControl?.clearValidators();
      }
      headControl?.updateValueAndValidity();

      this.cdRef.detectChanges();
    }); */
  }

  ngOnInit(): void {
    this.getAllBarangays();
    this.getTopCoordinators();
    this.getCoordinators();
    this.getLeaders();
    this.getTopDirects();
    this.getCoorDirects();
    this.getMultipleEntries();

    this.frmVoter.get('category')?.valueChanges.subscribe((categoryValue) => {
      const headControl = this.frmVoter.get('head');
  
      const requiresHead = [2, 3, 4, 5, 6].includes(categoryValue);
  
      if (requiresHead) {
        headControl?.setValidators([Validators.required]);
      } else {
        headControl?.clearValidators();
      }
  
      headControl?.updateValueAndValidity();
      this.cdRef.detectChanges(); // keep this if you're modifying bindings dynamically
    });
  }

  get ctrl() {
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
    this.voterSvc.getTopCoordinators(token).subscribe({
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
    this.voterSvc.getCoordinators(token).subscribe({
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
    this.voterSvc.getLeaders(token).subscribe({
      next: (response: IServerResponse) => {
        this.leaders = response.data;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  getTopDirects() {
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getTopDirects(token).subscribe({
      next: (response: IServerResponse) => {
        this.topDirects = response.data;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  getCoorDirects() {
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getCoorDirects(token).subscribe({
      next: (response: IServerResponse) => {
        this.coorDirects = response.data;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  getMultipleEntries() {
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getMultipleEntries(token).subscribe({
      next: (response: IServerResponse) => {
        this.duplicateData = response.data;

        this.duplicate = this.duplicateData ? Object.keys(this.duplicateData).length : 0;
                
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    })
  }

  get frmControl(): { [key: string]: AbstractControl } {
    return this.frmVoter.controls;
  }

  onGuardianSelect(e: any) {
    //this.disableBrgy = e.checked;
    this.guardian = e.checked;

    /* console.log(this.barangays);
    

    if (e.checked) {
      this.frmVoter.patchValue({brgy: 28});
      this.selectedBrgyId = 28;
      this.frmVoter.get('brgy')?.disable();
    } else {
      this.frmVoter.patchValue({brgy: null});
      this.selectedBrgyId = 0;
      this.frmVoter.get('brgy')?.enable();
    }

    this.frmVoter.value; */
  }

  onBarangayChange(event: MatSelectChange) {
    this.selectedBrgyId = event.value;

    this.frmVoter.get('category')?.setValue(0);
    this.selectedCatId = 0;
  }

  onCategoryChange(event: MatSelectChange) {
    this.frmVoter.get('head')?.setValue(null);
    this.selectedCatId = event.value;

    this.frmVoter.get('head')?.patchValue(null);
    if (this.selectedCatId == 2 || this.selectedCatId == 5) {
      this.filteredTopCoordinatorsByBrgy = this.topCoordinators.filter(
        (top) => top.brgy === this.selectedBrgyId
      );
    } else if (this.selectedCatId == 3 || this.selectedCatId == 6) {
      this.filteredCoordinatorsByBrgy = this.coordinators.filter(
        (coordinator) => coordinator.brgy === this.selectedBrgyId
      );

      this.filteredTopDirectsByBrgy = this.topDirects.filter(
        (topDirect) => topDirect.brgy === this.selectedBrgyId
      )

      this.filteredCoorDirectsByBrgy = this.coorDirects.filter(
        (coorDirect) => coorDirect.brgy === this.selectedBrgyId
      )

      this.filteredSearchedCoordinators = this.frmVoter
        .get('head')!
        .valueChanges.pipe(
          debounceTime(300),
          startWith(''),
          map((value) => {
            const input = typeof value === 'string' ? value : value?.input;
            return input
              ? this._filterSearchedCoordinators(input as string)
              : this.filteredCoordinatorsByBrgy.slice();
          })
        );

      this.filteredSearchedTopDirects = this.frmVoter
        .get('head')!
        .valueChanges.pipe(
          debounceTime(300),
          startWith(''),
          map((value) => {
            const input = typeof value === 'string' ? value : value?.input;
            return input
              ? this._filterSearchedTopDirects(input as string)
              : this.filteredTopDirectsByBrgy.slice();
          })
        );

      this.filteredSearchedCoorDirects = this.frmVoter
        .get('head')!
        .valueChanges.pipe(
          debounceTime(300),
          startWith(''),
          map((value) => {
            const input = typeof value === 'string' ? value : value?.input;
            return input
              ? this._filterSearchedCoorDirects(input as string)
              : this.filteredCoorDirectsByBrgy.slice();
          })
        );
    } else if (this.selectedCatId == 4) {
      this.filteredLeadersByBrgy = this.leaders.filter(
        (leaders) => leaders.brgy === this.selectedBrgyId
      );

      this.filteredTopDirectsByBrgy = this.topDirects.filter(
        (topDirect) => topDirect.brgy === this.selectedBrgyId
      )

      this.filteredCoorDirectsByBrgy = this.coorDirects.filter(
        (coorDirect) => coorDirect.brgy === this.selectedBrgyId
      )

      
      this.filteredSearchedLeaders = this.frmVoter
        .get('head')!
        .valueChanges.pipe(
          debounceTime(300),
          startWith(''),
          map((value) => {
            const input = typeof value === 'string' ? value : value?.input;
            return input
              ? this._filterSearchedLeaders(input as string)
              : this.filteredLeadersByBrgy.slice();
          })
        );

      this.filteredSearchedTopDirects = this.frmVoter
        .get('head')!
        .valueChanges.pipe(
          debounceTime(300),
          startWith(''),
          map((value) => {
            const input = typeof value === 'string' ? value : value?.input;
            return input
              ? this._filterSearchedTopDirects(input as string)
              : this.filteredTopDirectsByBrgy.slice();
          })
        );

      this.filteredSearchedCoorDirects = this.frmVoter
        .get('head')!
        .valueChanges.pipe(
          debounceTime(300),
          startWith(''),
          map((value) => {
            const input = typeof value === 'string' ? value : value?.input;
            return input
              ? this._filterSearchedCoorDirects(input as string)
              : this.filteredCoorDirectsByBrgy.slice();
          })
        );
    }

    this.cdRef.detectChanges();
  }

  private _filterSearchedLeaders(input: string): Ivoter[] {
    const filterValue = input.toLowerCase();

    return this.filteredLeadersByBrgy.filter(
      (leader) =>
        leader.lastname.toLowerCase().includes(filterValue) ||
        leader.firstname.toLowerCase().includes(filterValue)
    );
  }

  private _filterSearchedCoordinators(input: string): Ivoter[] {
    const filterValue = input.toLowerCase();
    
    return this.filteredCoordinatorsByBrgy.filter(
      (coordinator) =>
        coordinator.lastname.toLowerCase().includes(filterValue) ||
        coordinator.firstname.toLowerCase().includes(filterValue)
    );
  }

  private _filterSearchedTopDirects(input: string): Ivoter[] {
    const filterValue = input.toLowerCase();
    
    return this.filteredTopDirectsByBrgy.filter(
      (topDirect) =>
        topDirect.lastname.toLowerCase().includes(filterValue) ||
        topDirect.firstname.toLowerCase().includes(filterValue)
    );
  }

  private _filterSearchedCoorDirects(input: string): Ivoter[] {
    const filterValue = input.toLowerCase();
    
    return this.filteredCoorDirectsByBrgy.filter(
      (coorDirect) =>
        coorDirect.lastname.toLowerCase().includes(filterValue) ||
        coorDirect.firstname.toLowerCase().includes(filterValue)
    );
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

  displayFamilyLeadersFn(leader: Ivoter): string {
    return leader
      ? leader.lastname +
          ', ' +
          leader.firstname +
          (leader.middle != null ? ' ' + leader.middle + '. ' : ' ')
      : '';
  }

  displayCoordinatorFn(coordinator: Ivoter): string {
    return coordinator
      ? coordinator.lastname +
          ', ' +
          coordinator.firstname +
          (coordinator.middle != null ? ' ' + coordinator.middle + '. ' : ' ')
      : '';
  }

  displayTopDirectsFn(topDirect: Ivoter): string {
    return topDirect
      ? topDirect.lastname +
          ', ' +
          topDirect.firstname +
          (topDirect.middle != null ? ' ' + topDirect.middle + '. ' : ' ')
      : '';
  }

  displayCoorDirectsFn(coorDirect: Ivoter): string {
    return coorDirect
      ? coorDirect.lastname +
          ', ' +
          coorDirect.firstname +
          (coorDirect.middle != null ? ' ' + coorDirect.middle + '. ' : ' ')
      : '';
  }

  onHeadChange(e: any) {
    console.log(e);
  }

  onAdd(v: any | null) {
    const voter = this.frmVoter.value;
    let coordinatorId: any = null;
    let topCoordinatorId: any = null;
    let voterData: IVoterData;

    if (this.frmVoter.invalid) {
      this.matSnackBar.open(
        'Please do not leave required field/s empty',
        'OK',
        { duration: 3000 }
      );
      return;
    }

    const date = new Date(voter.dob);
    const localDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()); // Removes timezone offset

    const formattedDate = this.datePipe.transform(localDate, 'yyyy-MM-dd');

    voter.dob = formattedDate;

    let comelecRecord: any = null;
    if (this.ctrl['comelec'].value) {
      comelecRecord = v;
    }

    if (this.selectedCatId == 4) {
      // member
      coordinatorId = this.leaders.find(
        (leader) => leader.id === voter.head.id
      )?.coordinator;
      topCoordinatorId = this.coordinators.find(
        (coordinator) => coordinator.id === coordinatorId
      )?.top;

      voterData = {
        comelec: voter.comelec,
        recordId: voter.comelec ? comelecRecord.id : null,
        firstname: voter.comelec ? comelecRecord.firstname : voter.firstname,
        middle: voter.comelec ? comelecRecord.middle : voter.middle,
        lastname: voter.comelec ? comelecRecord.lastname : voter.lastname,
        dob: voter.dob,
        address: voter.comelec ? comelecRecord.address : voter.address,
        precinct: voter.comelec ? comelecRecord.precinct : voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        leader: voter.head?.id,
        coordinator: coordinatorId,
        top: topCoordinatorId ? topCoordinatorId : voter.head.top,
        assigned: 1,
      };
    } else if (this.selectedCatId == 3 || this.selectedCatId == 6) {
      // leader
      topCoordinatorId = this.coordinators.find(
        (coordinator) => coordinator.id === voter.head
      )?.top;

      voterData = {
        comelec: voter.comelec,
        recordId: voter.comelec ? comelecRecord.id : null,
        firstname: voter.comelec ? comelecRecord.firstname : voter.firstname,
        middle: voter.comelec ? comelecRecord.middle : voter.middle,
        lastname: voter.comelec ? comelecRecord.lastname : voter.lastname,
        address: voter.comelec ? comelecRecord.address : voter.address,
        dob: voter.dob,
        precinct: voter.comelec ? comelecRecord.precinct : voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        coordinator: voter.head?.id,
        top: voter.head?.top,
        assigned: 1,
      };
    } else if (this.selectedCatId == 2 || this.selectedCatId == 5) {
      // coordinator
      voterData = {
        comelec: voter.comelec,
        recordId: voter.comelec ? comelecRecord.id : null,
        firstname: voter.comelec ? comelecRecord.firstname : voter.firstname,
        middle: voter.comelec ? comelecRecord.middle : voter.middle,
        lastname: voter.comelec ? comelecRecord.lastname : voter.lastname,
        address: voter.comelec ? comelecRecord.address : voter.address,
        dob: voter.dob,
        precinct: voter.comelec ? comelecRecord.precinct : voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        top: voter.head,
        assigned: 1,
      };
    } else {
      voterData = {
        comelec: voter.comelec,
        recordId: voter.comelec ? comelecRecord.id : null,
        firstname: voter.comelec ? comelecRecord.firstname : voter.firstname,
        middle: voter.comelec ? comelecRecord.middle : voter.middle,
        lastname: voter.comelec ? comelecRecord.lastname : voter.lastname,
        address: voter.comelec ? comelecRecord.address : voter.address,
        dob: voter.dob,
        precinct: voter.comelec ? comelecRecord.precinct : voter.precinct,
        brgy: this.selectedBrgyId,
        category: this.selectedCatId,
        assigned: 1,
      };
    }

    const existingVoters = this.voters.data;

    const isDuplicate = existingVoters.some(
      (v) =>
        v.firstname === voterData.firstname &&
        v.middle === voterData.middle &&
        v.lastname === voterData.lastname &&
        v.address === voterData.address &&
        v.precinct === voterData.precinct &&
        v.dob == voterData.dob
    );

    if (isDuplicate) {
      this.matSnackBar.open(
        'Voter with the same details already exists',
        'OK',
        { duration: 3000 }
      );
      return;
    }

    if (existingVoters.length > 0) {
      const isSameBarangay = existingVoters.every(
        (v) => v.brgy === voterData.brgy
      );
      if (!isSameBarangay) {
        this.matSnackBar.open(
          'The voter cannot be added because they belong to a different barangay',
          'OK',
          { duration: 3000 }
        );
        return;
      }

      
    }

    this.voters.data = [...this.voters.data, voterData];
    this.matSnackBar.open('Voter added successfully', 'OK', { duration: 3000 });

    if (!this.ctrl['comelec'].value) {
      this.frmVoter.patchValue({
        lastname: null,
        firstname: null,
        middle: null,
        votersName: null,
        address: 'NA',
        precinct: 'NA',
        dob: new Date(),
      });
    }
    
  }

  removeVoter(row: any) {
    const index = this.voters.data.indexOf(row);
    if (index > -1) {
      this.voters.data.splice(index, 1);
      this.voters.data = [...this.voters.data];
    }
  }

  onSaveAssignment() {
    if (this.voters.data.length <= 0) {
      this.matSnackBar.open('No data to save.', 'OK', {duration: 3000});
      return;
    }

    const dialog = this.matDialog.open(ConfirmComponent, {
      data: {
        title: 'Confirm Encode',
        body: 'Do you want to encode these data?',
        yesBtn: 'Yes',
        noBtn: 'Cancel',
      },
      width: '364px',
      disableClose: true
    });

    dialog.afterClosed().subscribe((response: number) => {
      if (response == 1) {
        this.saveAssignment();
      }
    });
  }

  saveAssignment() {
    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      payLoad: {
        toEncode: this.voters.data,
        user: this.user
      },
      token: token,
    };

    this.voterSvc.encodeVoter(postData).subscribe({
      next: (response: IServerResponse) => {
        if (response.status == 400) { 
          this.matSnackBar.open(response.message, 'OK', {duration: 3000});
          return;
        }

        const dialog = this.matDialog.open(ShowMessageComponent, {
          data: {
            title: 'System Message',
            body: response.message,
            yesBtn: 'Encode Again',
            noBtn: 'Encoded List',
            data: response.data,
          },
          disableClose: true
        });

        dialog.afterClosed().subscribe((response: number) => {
          if (response === 1) {
            this.initializeForm();
            this.getTopCoordinators();
            this.getCoordinators();
            this.getLeaders();

            this.voters = new MatTableDataSource();
            this.selectedBrgy = '';
            this.selectedBrgyId = 0;
            this.selectedCatId = 0;
            this.selectedHead = null;
            this.selectedIdOfHead = 0;

            this.initSearchComelecRecord(); 
          } else {
            this.location.back();
          }
        });

        this.getMultipleEntries();
        this.initSearchComelecRecord();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  notifFromDupComp(e: any) {
    this.getMultipleEntries();
  }

  back() {
    this.location.back();
  }

  onCheckBoxChange(e: MatCheckboxChange) {
    const votersNameControl = this.frmVoter.get('votersName');
    const votersFirstNameControl = this.frmVoter.get('firstname');
    const votersLastNameControl = this.frmVoter.get('lastname');

    if (e.checked) {
      votersNameControl?.setValidators([Validators.required]);
      votersFirstNameControl?.clearValidators();
      votersLastNameControl?.clearValidators();

      this.frmVoter.patchValue({
        firstname: null,
        middle: null,
        lastname: null,
        address: 'NA', 
        precinct: 'NA',
      });
    } else {
      votersNameControl?.clearValidators();
      votersFirstNameControl?.setValidators([Validators.required]);
      votersLastNameControl?.setValidators([Validators.required]);

      this.frmVoter.patchValue({
        votersName: null,
        address: 'NA',
        precinct: 'NA',
      });
    }
    votersNameControl?.updateValueAndValidity();
    votersFirstNameControl?.updateValueAndValidity();
    votersLastNameControl?.updateValueAndValidity();

    this.cdRef.detectChanges();
  }

  displayVoterName(voter: any): string {
    return voter ? `${voter.lastname}, ${voter.firstname} ${voter.middle}` : '';
  }

  onVoterNameChange(e: any) {
    const voter = e.option.value;
    
    if (this.ctrl['comelec'].value) {
        this.frmVoter.patchValue({
          address: voter.address,
          precinct: voter.precinct,
        });
    } else {
      this.frmVoter.patchValue({
        firstname: null,
        middle: null,
        lastname: null,
        address: 'NA',
        precinct: 'NA',
      });
    }
  }

  addVoter(voter: any) {
    if (this.ctrl['comelec'].value) {
        this.frmVoter.patchValue({
          address: voter.address,
          precinct: voter.precinct,
        });
    } else {
      this.frmVoter.patchValue({
        firstname: null,
        middle: null,
        lastname: null,
        address: 'NA',
        precinct: 'NA',
      });
    }
  }

}