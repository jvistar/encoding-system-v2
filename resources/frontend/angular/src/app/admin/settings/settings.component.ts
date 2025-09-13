import { AfterViewInit, ChangeDetectorRef, Component, OnChanges, OnDestroy, signal, SimpleChanges, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { RouterLink } from '@angular/router';
import { SystemUsersComponent } from './system-users/system-users.component';
import { ImportVotersComponent } from './import-voters/import-voters.component';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SystemLogsComponent } from './system-logs/system-logs.component';
import { MatDialog } from '@angular/material/dialog';
import { SelectImportColumnsComponent } from './import-voters/select-import-columns/select-import-columns.component';
import { Ivoter } from '../../shared/models/ivoter';
import { MatTableDataSource } from '@angular/material/table';
import { VoterService } from '../../shared/services/voter.service';
import { Iuser } from '../../shared/models/iuser';
import { HashService } from '../../shared/services/hash.service';
import { ConfirmComponent } from '../../shared/modal/confirm/confirm.component';
import { IServerResponse } from '../../shared/models/iserver-response';
import { ShowMessageComponent } from '../../shared/modal/show-message/show-message.component';
import { HttpErrorResponse } from '@angular/common/http';
import { BarangayService } from '../../shared/services/barangay.service';
import { IBarangay } from '../../shared/models/ibarangay';
import { VoterBrgyIdService } from '../../shared/services/voter-brgy-id.service';
import { NewUserComponent } from './system-users/new-user/new-user.component';
import { BarangayComponent } from "./barangay/barangay.component";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AsyncPipe } from '@angular/common';
import { SpinnerService } from '../../shared/services/spinner.service';
import { NewBrgyComponent } from './barangay/new-brgy/new-brgy.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatTabsModule,
    MatButtonModule,
    MatTooltipModule,
    SystemUsersComponent,
    ImportVotersComponent,
    SystemUsersComponent,
    ImportVotersComponent,
    SystemLogsComponent,
    BarangayComponent,
    MatProgressSpinnerModule,
    AsyncPipe
],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent implements AfterViewInit, OnDestroy {
  user: Iuser;
  matTab = signal(0);
  data: any;

  barangays: IBarangay[] = [];

  toImport: Ivoter[] = [];

  @ViewChild(SystemUsersComponent) child!: SystemUsersComponent;
  @ViewChild(BarangayComponent) brgy!: BarangayComponent;
  constructor(
    private matDialog: MatDialog,
    private voterSvc: VoterService,
    private hashSvc: HashService,
    private voterBrgyId: VoterBrgyIdService,
    public spinnerSvc: SpinnerService,
    private cdRef: ChangeDetectorRef,
  ) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
    };
  }
  
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }
  
  ngAfterViewInit(): void {
    this.cdRef.detectChanges();
  }
  
  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.openDialog(file);
    }
  }

  openDialog(file: File): void {
    const dialogRef = this.matDialog.open(SelectImportColumnsComponent, {
      width: '420px',
      data: file,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.data = result;
      }
    });
  }

  onTabChange(event: MatTabChangeEvent) {
    switch (event.index) {
      case 0:
        this.matTab.set(0);
        break;
      case 1:
        this.matTab.set(1);
        break;
      case 2:
          this.matTab.set(2);
          break;
      case 3:
          this.matTab.set(3);
          break;
    }
  }

  onSaveImportClick() {
    const dialog = this.matDialog.open(ConfirmComponent, {
      data: {
        title: 'Confirm Saving',
        body: 'Do you want to save these imported data?',
        yesBtn: 'Yes',
        noBtn: 'Cancel',
      },
      width: '364px',
    });

    dialog.afterClosed().subscribe((response: any) => {
      if (response === 1) {
        this.storeImportedVoter();
      }
    });
  }

  storeImportedVoter() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;
  
    this.voterBrgyId.modifyVotersBrgy(this.data).subscribe(data => {
      this.toImport = data;

      const postData = {
        toEncode: this.toImport,
        user: this.user,
        token: token,
      };

      console.log(postData);

      this.voterSvc.storeImportedVoters(postData).subscribe({
        next: (response: IServerResponse) => {
          this.matDialog.open(ShowMessageComponent, {
            data: {
              title: 'System Message',
              body: response.message,
              yesBtn: 'OK',
              noBtn: 'CANCEL',
              data: response.data,
            },
          });
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.spinnerSvc.hide();
        },
        complete: () => {
          this.spinnerSvc.hide();
        }
      });
    });
  }
  
  newUser() {
    const dialog = this.matDialog.open(NewUserComponent, {
      width: '450px'
    });

    dialog.afterClosed().subscribe(() => {
      this.child.onNewUserDialogClosed();
    }); 
  }

  newBrgy() {
    const dialog = this.matDialog.open(NewBrgyComponent, {
      width: '370px'
    });

    dialog.afterClosed().subscribe(() => {
      this.brgy.getBrgysListAssigned();
    });
  }
}
