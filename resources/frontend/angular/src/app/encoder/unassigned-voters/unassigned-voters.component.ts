import { SelectionModel } from '@angular/cdk/collections';
import { Location } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { VoterService } from '../../shared/services/voter.service';
import { HashService } from '../../shared/services/hash.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatMenuModule } from '@angular/material/menu';
import { IBarangay } from '../../shared/models/ibarangay';
import { BarangayService } from '../../shared/services/barangay.service';
import { IunassignedVoters } from '../../shared/models/iunassigned-voters';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Ivoter } from '../../shared/models/ivoter';
import { Iuser } from '../../shared/models/iuser';

@Component({
  selector: 'app-unassigned-voters',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatTableModule,
    MatCheckboxModule,
    MatMenuModule,
    MatSelectModule,
    MatSnackBarModule,
  ],
  templateUrl: './unassigned-voters.component.html',
  styleUrl: './unassigned-voters.component.scss',
})
export class UnassignedVotersComponent implements OnInit {
  user: Iuser;
  displayedColumns: string[] = ['select', 'name', 'brgy'];
  displayedColumns2: string[] = ['name', 'category', 'brgy'];

  voters = new MatTableDataSource<IunassignedVoters>([]);
  originalVoters: IunassignedVoters[] = [];

  selection = new SelectionModel<any>(true, []);

  barangays: IBarangay[] = [];
  selectedBrgy: string = '';
  selectedBrgyId: number = 0;
  selectedCategory: number = 0;
  selectedCategoryString: string = '';
  assignedCategory: string = 'Select Category';

  selectedVoters: IunassignedVoters[] = [];
  toBeAssignedVoters = new MatTableDataSource<IunassignedVoters>([]);

  topCoordinators: Ivoter[] = [];
  coordinators: Ivoter[] = [];
  leaders: Ivoter[] = [];

  filteredTopCoordinatorsByBrgy: Ivoter[] = [];
  filteredCoordinatorsByBrgy: Ivoter[] = [];
  filteredLeadersByBrgy: Ivoter[] = [];

  selectedIdOfHead: number = 0; // id of leader or coordinator or top

  constructor(
    private location: Location,
    private voterSvc: VoterService,
    private hashSvc: HashService,
    private brgySvc: BarangayService,
    private cdr: ChangeDetectorRef,
    private matSnackBar: MatSnackBar
  ) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name
    };
  }

  ngOnInit(): void {
    this.getTopCoordinators();
    this.getCoordinators();
    this.getLeaders();
    this.getAllUnassignedVoters();
    this.getAllBarangays();
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.voters.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.voters.data);
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${
      row.position + 1
    }`;
  }

  getAllUnassignedVoters() {
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getAllUnassignedVoters(token).subscribe({
      next: (response: IServerResponse) => {
        this.originalVoters = response.data;
        this.voters = new MatTableDataSource(this.originalVoters);

        this.voters.filterPredicate = (
          data: IunassignedVoters,
          filter: string
        ) => {
          const searchTerm = filter.trim().toLowerCase();
          return (
            data.firstname.toLowerCase().includes(searchTerm) ||
            data.lastname.toLowerCase().includes(searchTerm)
          );
        };
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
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

  filterVotersByBrgy(selectedBrgy: string) {
    if (selectedBrgy === '') {
      this.voters.data = this.originalVoters;
    } else {
      this.selectedBrgy = selectedBrgy;
      this.voters.data = this.originalVoters.filter(
        (voter) => voter.brgyName == selectedBrgy
      );

      this.voters.filterPredicate = (
        data: IunassignedVoters,
        filter: string
      ) => {
        const searchTerm = filter.trim().toLowerCase();
        return (
          data.firstname.toLowerCase().includes(searchTerm) ||
          data.lastname.toLowerCase().includes(searchTerm)
        );
      };
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.voters.filter = filterValue.trim().toLowerCase();
  }

  onSelectCategory(event: MatSelectChange) {
    this.selectedCategory = +event.value;
    this.cdr.detectChanges();

    switch (this.selectedCategory) {
      case 1:
        this.assignedCategory = "Top Coordinator's Name";
        this.selectedCategoryString = 'Top Coordinator';
        break;
      case 2:
        this.assignedCategory = "Coordinator's Name";
        this.selectedCategoryString = 'Coordinator';
        break;
      case 3:
        this.assignedCategory = "Family Leader's Name";
        this.selectedCategoryString = 'Family Leader';
        break;
      case 4:
        this.assignedCategory = "Member's Name";
        this.selectedCategoryString = 'Member';
        break;
    }

    this.updateVotersCategory();
  }

  onMoveAssign() {
    const selectedVoters = this.selection.selected;

    if (selectedVoters.length === 0) {
      this.matSnackBar.open('No voters selected.', 'OK', {
        duration: 3000,
      });
      return;
    }

    if (!this.selectedCategoryString) {
      this.matSnackBar.open(
        'Please select a category before assigning voters.',
        'OK',
        {
          duration: 3000,
        }
      );
      return;
    }

    const firstBrgy = selectedVoters[0]?.brgyName;
    const allSameBrgy = selectedVoters.every(
      (voter) => voter.brgyName === firstBrgy
    );

    if (allSameBrgy) {
      this.selectedVoters = selectedVoters.map((voter) => ({
        ...voter,
        assignedCategory: this.selectedCategoryString,
      }));

      this.toBeAssignedVoters = new MatTableDataSource(this.selectedVoters);

      const firstRecordBrgyName = this.toBeAssignedVoters.data[0]?.brgyName;
      this.selectedBrgy = firstRecordBrgyName;

      const selectedBarangay = this.barangays.find(
        (barangay) => barangay.name === this.selectedBrgy
      );
      
      this.selectedBrgyId = selectedBarangay?.id as number;

      console.log(this.selectedBrgyId);

      this.filteredTopCoordinatorsByBrgy = this.topCoordinators.filter(
        (top) => top.brgy === this.selectedBrgyId
      );
      console.log(this.filteredTopCoordinatorsByBrgy);
      this.filteredCoordinatorsByBrgy = this.coordinators.filter(
        (coordinator) => coordinator.brgy === this.selectedBrgyId
      );
      console.log(this.filteredCoordinatorsByBrgy);
      this.filteredLeadersByBrgy = this.leaders.filter(
        (leaders) => leaders.brgy === this.selectedBrgyId
      );
      console.log(this.filteredLeadersByBrgy);

      this.matSnackBar.open(
        `Voters successfully assigned to ${this.selectedCategoryString}.`,
        'OK',
        {
          duration: 3000,
        }
      );
    } else {
      this.matSnackBar.open(
        'Selected voters must be from the same barangay.',
        'OK',
        {
          duration: 3000,
        }
      );
    }
  }

  updateVotersCategory() {
    const updatedData = this.toBeAssignedVoters.data.map((voter) => {
      return { ...voter, assignedCategory: this.selectedCategoryString };
    });

    this.toBeAssignedVoters.data = updatedData;

    if (!this.selectedBrgy) {
      const firstRecordBrgyName = this.toBeAssignedVoters.data[0]?.brgyName;
      this.selectedBrgy = firstRecordBrgyName;
    }

    this.toBeAssignedVoters._updateChangeSubscription();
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

  back() {
    this.location.back();
  }

  onSelectHead(e: MatSelectChange) {
    if (e) {
      this.selectedIdOfHead = e.value;
    }
  }

  onSaveAssignment() {
    const assignedVoters = this.toBeAssignedVoters.data;

    // Show snackbar for missing selections based on category
    if (this.selectedCategory == 4 && this.selectedIdOfHead == 0) {
      // Member
      this.matSnackBar.open('Please select Family Leader', 'OK', {
        duration: 3000
      });

      return;
    } else if (this.selectedCategory == 3 && this.selectedIdOfHead == 0) {
      // Coordinator
      this.matSnackBar.open('Please select Coordinator', 'OK', {
        duration: 3000
      });

      return;
    } else if (this.selectedCategory == 2 && this.selectedIdOfHead == 0) {
      // Top Coordinator
      this.matSnackBar.open('Please select Top Coordinator', 'OK', {
        duration: 3000
      });

      return;
    }

    let postDataArray: any[] = assignedVoters.map((assignedVoter) => {
      let coordinatorId: any = null;
      let topCoordinatorId: any = null;

      if (this.selectedCategory === 4) { //member
        coordinatorId = this.leaders.find(
          (leader) => leader.id === this.selectedIdOfHead
        )?.coordinator;
        topCoordinatorId = this.coordinators.find(
          (coordinator) => coordinator.id === coordinatorId
        )?.top;

        return {
          id: assignedVoter.id,
          category: this.selectedCategory,
          leader: this.selectedIdOfHead,
          coordinator: coordinatorId,
          top: topCoordinatorId,
          assigned: 1,
        };
      } else if (this.selectedCategory === 3) { //leader
        topCoordinatorId = this.coordinators.find(
          (coordinator) => coordinator.id === this.selectedIdOfHead
        )?.top;

        return {
          id: assignedVoter.id,
          category: this.selectedCategory,
          coordinator: this.selectedIdOfHead,
          top: topCoordinatorId,
          assigned: 1,
        };
      } else if (this.selectedCategory === 2) { //coordinator
        return {
          id: assignedVoter.id,
          category: this.selectedCategory,
          top: this.selectedIdOfHead,
          assigned: 1,
        };
      }

      return { //top coordinator
        id: assignedVoter.id,
        category: this.selectedCategory,
        assigned: 1,
      };
    });

    const token = this.hashSvc.getItem('auth_token') as string;
    console.log(postDataArray);
    const postData = {
      data: postDataArray,
      token: token,
      user: this.user
    }
    this.voterSvc.assignImportedVoters(postData)
      .subscribe({
        next: (response: IServerResponse) => {
          this.matSnackBar.open(response.message, 'OK', {duration: 3000});
          this.getTopCoordinators();
          this.getCoordinators();
          this.getLeaders();
          this.getAllUnassignedVoters();

          this.selection.clear();

          this.selectedVoters = [];
          this.toBeAssignedVoters = new MatTableDataSource<IunassignedVoters>([]);

        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        },
      });
  }
}
