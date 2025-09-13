import { ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SpinnerService } from '../../../shared/services/spinner.service';
import { AsyncPipe, DatePipe, JsonPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { BarangayService } from '../../../shared/services/barangay.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { HashService } from '../../../shared/services/hash.service';
import { VoterService } from '../../../shared/services/voter.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
    AsyncPipe,
    DatePipe,
    JsonPipe
  ],
  templateUrl: './attendance.component.html',
  styleUrl: './attendance.component.scss'
})
export class AttendanceComponent implements OnInit, OnDestroy {
  voters = [];
  displayedColumns: string[] = ['category', 'birth', 'contact', 'precinct', 'signature'];
  dataSource = new MatTableDataSource<any>();

  selectCatId: number = 0;
  selectedCatName: string = "";

  barangays: any[] = [];
  selectedBrgyId: number = 0;
  selectedBrgyName: string = "";

  topCoordinators: any[] = [];
  coordinators: any[] = [];
  leaders: any[] = [];

  topCoordinatorsBrgy: any[] = [];
  coordinatorsBrgy: any[] = [];
  leadersBrgy: any[] = [];

  categories: any[] = [
    {id: 1, name: 'Top Coordinator'},
    {id: 2, name: 'Coordinator'},
    {id: 3, name: 'Family Leader'},
  ];


  selectedVoter: any;

  voterByBrgy: any[] = [];

  frm: FormGroup;

  theTopCoor: any;
  thoCoor: any;

  @ViewChild('printArea', {static: false}) printArea!: ElementRef;
  constructor(
    public spinnerSvc: SpinnerService,
    private brgySvc: BarangayService,
    private hashSvc: HashService,
    private voterSvc: VoterService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {

    this.frm = this.fb.group({
      voter: [''],
      subCtrl: ['']
    })
  }

  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }

  ngOnInit(): void {
    this.getAllBarangays();
    this.getTopCoordinators();
    this.getCoordinators();
    this.getLeaders();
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

  onSelectBrgy(e: MatSelectChange) {
    this.selectedBrgyId = e.value;
    this.selectedBrgyName = e.source.triggerValue;
  }

  onSelectCategory(e: MatSelectChange) {
    this.selectCatId = e.value;
    this.selectedCatName = e.source.triggerValue;

    if (this.selectCatId == 1){
      this.voterByBrgy = [...this.topCoordinators.filter((top: any) => {
        return top.brgy == this.selectedBrgyId
      })];

      this.cdRef.detectChanges();
    }

    if (this.selectCatId == 2){
      this.voterByBrgy = this.coordinators.filter((coor: any) => {
        return coor.brgy == this.selectedBrgyId
      });

      this.cdRef.detectChanges();
    }

    if (this.selectCatId == 3) {
      this.theTopCoor = null;
    }
  }

  onSelectVoter(e: any) {
    this.selectedVoter = this.voterByBrgy.find((v: any) => v.id == e.value);

    if (this.selectCatId != 1)  {
      if (this.selectedVoter.category == 2 || this.selectedVoter.category == 3 && (this.selectCatId == 2 || this.selectCatId == 3) ) {
        const topOfSelectedVoter = this.selectedVoter.top;
        
        this.theTopCoor = this.topCoordinators.find(v => v.id == topOfSelectedVoter);
      }
    }
    
  }

  get ctrl(){
    return this.frm.controls;
  }

  onGenerateAttendance() {
    
    const voterSelect = document.querySelector('mat-select[formControlName="voter"]');
    
    if (this.ctrl['voter'].value == 0 || this.ctrl['voter'].value == 'A'){ //|| +(this.coorCtrl.value ?? 0) == 0 || +(this.leaderCtrl.value ?? 0) == 0
      
      if (this.selectCatId == 1){       
        this.topCoordinatorsBrgy = [...this.topCoordinators.filter((top: any) => {
          return top.brgy == this.selectedBrgyId
        })];

        
        this.dataSource = new MatTableDataSource<any>(this.topCoordinatorsBrgy);
      }

      if (this.selectCatId == 2){
        this.coordinatorsBrgy = this.coordinators.filter((coor: any) => {
          return coor.brgy == this.selectedBrgyId
        });

        this.dataSource = new MatTableDataSource<any>(this.coordinatorsBrgy);
      }

      if (this.selectCatId == 3){
        
        this.leadersBrgy = this.leaders.filter((leader: any) => {
          return leader.brgy == this.selectedBrgyId
        });

        this.dataSource = new MatTableDataSource<any>(this.leadersBrgy);
      }
      
      this.cdRef.detectChanges();
    } else {
      const id = this.ctrl['voter'].value;

      if (this.ctrl['subCtrl'].value == 2 && this.selectCatId == 1){
        this.coordinatorsBrgy = this.coordinators.filter((coor: any) => {
          return coor.brgy == this.selectedBrgyId
        });

        const coords = this.coordinatorsBrgy.filter((coor: any) => {
          return coor.top == id
        });
        

        this.dataSource = new MatTableDataSource<any>(coords);
      } else if (this.ctrl['subCtrl'].value == 3 && this.selectCatId == 2){
        this.leadersBrgy = this.leaders.filter((leader: any) => {
          return leader.brgy == this.selectedBrgyId
        });

        const leaders = this.leadersBrgy.filter((leader: any) => {
          return leader.coordinator == id
        });

        this.dataSource = new MatTableDataSource<any>(leaders);
      } else {
        this.leadersBrgy = this.leaders.filter((leader: any) => {
          return leader.brgy == this.selectedBrgyId
        });

        const leaders = this.leadersBrgy.filter((leader: any) => {
          return leader.top == id
        });
        
        this.dataSource = new MatTableDataSource<any>(leaders);
      }

    } 
    
  }

  onPrintPreview() {
    setTimeout(() => {
      const printContents = this.printArea?.nativeElement.innerHTML;

      const popupWin = window.open('', '_blank');
      if (popupWin) {
        popupWin.document.open();
        popupWin.document.write(`
          <html>
          <head>
            <title>Attendance Sheet - Encoding System</title>
            <style>

              @media print {
                #input-container {
                  display: none !important;
                }

                table {
                  width: 100%;
                }

                .btn-area {
                  display: none;
                }
              }


                table {
                  font-family: "Roboto", serif;
                  font-size: 16px;
                }

                .legend {
                  font-size: 10px;
                  vertical-align: super;
                  font-weight: 500;
                  color: #004718;
                }

                .table-letter-head {
                    font-size: 28px;
                    color: #004718;
                    text-align: center;
                    font-weight: 600;
                    word-spacing: 4px;
                    letter-spacing: 2px;
                    font-family: "Times New Roman", serif;
                    text-transform: uppercase;
                }

                .brgy-name {
                  color: #000;
                  font-size: 32px;
                  font-weight: 700;
                }

                .voter-name {
                  display: flex;
                  align-items: flex-start;
                  width: auto;
                  margin: 12px 0;
                  gap: 10px;
                  font-size: 20px;
                  text-transform: uppercase;
                }

                .title {
                  color: #000;
                  font-size: 22px;
                }

                .table-legend {
                   font-size: 12px;
                   width: 350px;
                }

                .cdk-column-category {
                  width: 310px;
                  min-width: 310px;
                }

                .cdk-column-birth, cdk-column-precinct, cdk-column-contact, cdk-column-signature {
                  max-width: 140px;
                  min-width: 140px;
                }

              /*Add any additional print styles here */
              table { width: 100%; border-collapse: collapse; }
              .main-table th, .main-table td { border: 1px solid black; padding: 8px; text-align: left; }
            </style>
          </head>
          <body onload="window.print(); window.close();">
            
            
            <table width="100%">
              <tr class="btn-area" style="margin-bottom: 5px;">
                <td style="text-align: center;">
                  <button onclick="window.print();">PRINT</button>
                </td>
              </tr>
              <tr style="margin-bottom: 5px;">
                <td><img src="../../assets/logos/apt_logo.gif" style="width: 82px;align-items: center;
                    justify-content: center;"></td>
                <td class="table-letter-head" style="display: flex;
                    align-items: center;
                    justify-content: center;">
                    
                  ALYANSA SANG PUMULUYONG<br>TALISAYNON(APT)
                </td>
              </tr>
              <tr>
              <td></td>
                <td class="table-letter-head brgy-name">
                  BARANGAY ${this.selectedBrgyName ? this.selectedBrgyName.toUpperCase() : '??'}
                </td>
              </tr>
              <tr style="margin-bottom: 5px;">
              <td></td>
                <td class="table-letter-head title">
                  ATTENDANCE SHEET
                </td>
              </tr>
            </table>
            ${this.theTopCoor ? `
              <div class="voter-name" style="display: flex; justify-content: start center;">
                <span>Top Coordinator: </span> 
                <span>${this.theTopCoor.lastname}, ${this.theTopCoor.firstname} ${this.theTopCoor.middle ? this.theTopCoor.middle : ''}</span> 
              </div>
              ` : ''} 
           ${this.selectedVoter ? `
            <div class="voter-name" style="display: flex; justify-content: start center;">
              <span>${this.selectedCatName}: </span> 
              <span>${this.selectedVoter.lastname}, ${this.selectedVoter.firstname} ${this.selectedVoter.middle ? this.selectedVoter.middle : ''}</span> 
            </div>
            ` : ''}
            ${printContents}
          </body>
          </html>
        `);
      } else {
        console.error('Popup window failed to open.');
      }
    }, 500);
  }
}
