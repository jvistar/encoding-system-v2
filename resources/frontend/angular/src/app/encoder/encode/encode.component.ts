import { Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Location } from '@angular/common';

import { Router, RouterLink } from '@angular/router';
import { IBarangay } from '../../shared/models/ibarangay';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { BarangayService } from '../../shared/services/barangay.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { Ivoter } from '../../shared/models/ivoter';
import { VoterService } from '../../shared/services/voter.service';
import { debounceTime, map, Observable, startWith } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ShowMessageComponent } from '../../shared/modal/show-message/show-message.component';
import { HashService } from '../../shared/services/hash.service';
import { Iuser } from '../../shared/models/iuser';
import { ConfirmComponent } from '../../shared/modal/confirm/confirm.component';
@Component({
  selector: 'app-encode',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatInputModule,
    RouterLink,
    MatButtonModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatSelectModule,
    MatAutocompleteModule,
    FormsModule,
    ReactiveFormsModule,
    AsyncPipe,
    MatDialogModule,
  ],
  templateUrl: './encode.component.html',
  styleUrl: './encode.component.scss',
})
export class EncodeComponent implements OnInit {
  user: Iuser;
  customTooltip: string = '';
  frmEncode: FormGroup;
  barangays: IBarangay[] = [];

  topCoordinators: Ivoter[] = [];
  coordinators: Ivoter[] = [];
  leaders: Ivoter[] = [];

  filteredTopCoordinatorsByBrgy: Ivoter[] = [];
  filteredCoordinatorsByTopCoordinator: Ivoter[] = [];
  filteredLeadersByCoordinator: Ivoter[] = [];

  filteredTops: Observable<Ivoter[]> = new Observable<Ivoter[]>();
  filteredCoordinators: Observable<Ivoter[]> = new Observable<Ivoter[]>();
  filteredLeaders: Observable<Ivoter[]> = new Observable<Ivoter[]>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private brgySvc: BarangayService,
    private voterSvc: VoterService,
    private location: Location,
    private matDialog: MatDialog,
    private hashSvc: HashService
  ) {

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name
    };
    
    this.frmEncode = this.fb.group({
      brgy: [null, Validators.required],
      category: [null, Validators.required],
      top: [null],
      coordinator: [null],
      leader: [null],
      info: this.fb.array([]),
    });

    this.add();
    this.onCategoryChange();
  }

  ngOnInit(): void {
    this.getAllBarangays();
    this.getTopCoordinators();
    this.getCoordinators();
    this.getLeaders();
  }

  initializeForm() {
    this.frmEncode = this.fb.group({
      brgy: [null, Validators.required],
      category: [null, Validators.required],
      top: [null],
      coordinator: [null],
      leader: [null],
      info: this.fb.array([]),
    });

    this.add();
    this.onCategoryChange();
  }

  displayTopsFn(top: Ivoter): string {
    return top
      ? top.firstname +
          (top.middle != null ? ' ' + top.middle + '. ' : ' ') +
          top.lastname
      : '';
  }

  displayCoordinatorsFn(coordinator: Ivoter): string {
    return coordinator
      ? coordinator.firstname +
          (coordinator.middle != null ? ' ' + coordinator.middle + '. ' : ' ') +
          coordinator.lastname
      : '';
  }

  displayLeadersFn(leader: Ivoter): string {
    return leader
      ? leader.firstname +
          (leader.middle != null ? ' ' + leader.middle + '. ' : ' ') +
          leader.lastname
      : '';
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

  private _filterTopCoordinators(input: string): Ivoter[] {
    const filterValue = input.toLowerCase();

    return this.filteredTopCoordinatorsByBrgy.filter(
      (top) =>
        top.lastname.toLowerCase().includes(filterValue) ||
        top.firstname.toLowerCase().includes(filterValue)
    );
  }

  private _filterCoordinators(input: string): Ivoter[] {
    const filterValue = input.toLowerCase();

    return this.filteredCoordinatorsByTopCoordinator.filter(
      (coordinator) =>
        coordinator.lastname.toLowerCase().includes(filterValue) ||
        coordinator.firstname.toLowerCase().includes(filterValue)
    );
  }

  private _filterLeaders(input: string): Ivoter[] {
    const filterValue = input.toLowerCase();

    return this.filteredLeadersByCoordinator.filter(
      (leader) =>
        leader.lastname.toLowerCase().includes(filterValue) ||
        leader.firstname.toLowerCase().includes(filterValue)
    );
  }

  filterTopCoordinatorsByBrgy(e: MatSelectChange) {
    this.frmEncode.get('top')?.reset();
    this.filteredTopCoordinatorsByBrgy = [];
    this.filteredTopCoordinatorsByBrgy = this.topCoordinators.filter(
      (item) => item.brgy === e.value
    );

    this.filteredTops = this.frmEncode.get('top')!.valueChanges.pipe(
      debounceTime(300),
      startWith(''),
      map((value) => {
        const input = typeof value === 'string' ? value : value?.input;
        return input
          ? this._filterTopCoordinators(input as string)
          : this.filteredTopCoordinatorsByBrgy.slice();
      })
    );
  }

  filterCoordinatorsByTopCoordinator(e: MatAutocompleteSelectedEvent) {
    this.frmEncode.get('coordinator')?.reset();
    this.filteredCoordinatorsByTopCoordinator = [];
    this.filteredCoordinatorsByTopCoordinator = this.coordinators.filter(
      (item) => item.top == e.option.value.id
    );

    this.filteredCoordinators = this.frmEncode
      .get('coordinator')!
      .valueChanges.pipe(
        debounceTime(300),
        startWith(''),
        map((value) => {
          const input = typeof value === 'string' ? value : value?.input;
          return input
            ? this._filterCoordinators(input as string)
            : this.filteredCoordinatorsByTopCoordinator.slice();
        })
      );
  }

  filterLeadersByCoordinator(e: MatAutocompleteSelectedEvent) {
    this.frmEncode.get('leader')?.reset();
    this.filteredLeadersByCoordinator = [];
    this.filteredLeadersByCoordinator = this.leaders.filter(
      (item) => item.coordinator == e.option.value.id
    );

    this.filteredLeaders = this.frmEncode.get('leader')!.valueChanges.pipe(
      debounceTime(300),
      startWith(''),
      map((value) => {
        const input = typeof value === 'string' ? value : value?.input;
        return input
          ? this._filterLeaders(input as string)
          : this.filteredLeadersByCoordinator.slice();
      })
    );
  }

  get ctrl() {
    return this.frmEncode.controls;
  }

  list(): FormArray {
    return this.frmEncode.get('info') as FormArray;
  }

  add() {
    const listForm = this.fb.group({
      firstname: [null, Validators.required],
      mi: null,
      lastname: [null, Validators.required],
    });

    this.list().push(listForm);
  }

  remove(listIndex: number) {
    this.list().removeAt(listIndex);
  }

  discard() {
    this.router.navigate(['/encoder', { outlets: { encoder: ['encoded'] } }]);
  }

  onCategoryChange() {
    this.frmEncode.get('category')?.valueChanges.subscribe((value) => {
      const topControl = this.frmEncode.get('top');
      const coordinatorControl = this.frmEncode.get('coordinator');
      const leaderControl = this.frmEncode.get('leader');

      topControl?.clearValidators();
      coordinatorControl?.clearValidators();
      leaderControl?.clearValidators();

      if (value == 2) {
        topControl?.setValidators(Validators.required);

        coordinatorControl?.setValue(null);
        leaderControl?.setValue(null);

        this.customTooltip = 'Add Coordinator';
      } else if (value == 3) {
        topControl?.setValidators(Validators.required);
        coordinatorControl?.setValidators(Validators.required);

        leaderControl?.setValue(null);

        this.customTooltip = 'Add Leader';
      } else if (value == 4) {
        topControl?.setValidators(Validators.required);
        coordinatorControl?.setValidators(Validators.required);
        leaderControl?.setValidators(Validators.required);

        this.customTooltip = 'Add Member';
      } else {
        topControl?.setValue(null);
        coordinatorControl?.setValue(null);
        leaderControl?.setValue(null);

        this.customTooltip = 'Add Top Coordinator';
      }

      topControl?.updateValueAndValidity();
      coordinatorControl?.updateValueAndValidity();
      leaderControl?.updateValueAndValidity();
    });
  }

  back() {
    this.location.back();
  }

  encodeDataClick() {
    if (this.frmEncode.valid) {
      const dialog = this.matDialog.open(ConfirmComponent, {
        data: {
          title: "Confirm Encode",
          body: "Do you want to encode these data?",
          yesBtn: "Yes",
          noBtn: "Cancel"
        },
        width: "364px"
      });
  
      dialog.afterClosed().subscribe((response: any) => {
        if (response === 1) {
          this.encodeData();
        }
      });
    } else {
      this.matDialog.open(ShowMessageComponent, {
        data: {
          title: "Required Fields",
          body: "Please don't leave required fields empty.",
          yesBtn: "OK",
          hiddenNoBtn: true
        }
      });
    }
  }

  encodeData() {
    const dataToEncode = this.frmEncode.value;
    const token = this.hashSvc.getItem('auth_token') as string;
    
    const data = {
      toEncode: dataToEncode,
      user: this.user,
      token: token
    };

    this.voterSvc.encodeVoter(data).subscribe({
      next: (response: IServerResponse) => {

        const dialog = this.matDialog.open(ShowMessageComponent, {
          data: {
            title: "System Message",
            body: response.message,
            yesBtn: "Encode Again",
            noBtn: "Get Back",
            data: response.data
          }
        });

        dialog.afterClosed().subscribe((response: number) => {
          if (response === 1) {
            this.initializeForm();
            this.getTopCoordinators();
            this.getCoordinators();
            this.getLeaders();
          }
        });
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }
}
