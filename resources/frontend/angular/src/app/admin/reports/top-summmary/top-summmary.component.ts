import { ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BarangayService } from '../../../shared/services/barangay.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { HashService } from '../../../shared/services/hash.service';
import { VoterService } from '../../../shared/services/voter.service';
import { ReportsService } from '../../../shared/services/reports.service';
import { SpinnerService } from '../../../shared/services/spinner.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AsyncPipe } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';

interface Voter {
  id: number;
  firstname: string;
  lastname: string;
  middle: string;
  category: number;
  top?: number;
  coordinator?: number;
  leader?: number;
  precinct?: string;
  address: string;
}

interface HierarchyNode {
  id: number;
  category: number;
  topid: number | null;
  coorid: number | null;
  leader: number | null;
  name: string;
  directChildren: HierarchyNode[];
  coordinators: HierarchyNode[];
  familyLeaders: HierarchyNode[];
  level: number;
  address: string;
  precinct?: string;
  displayName: string;
}

@Component({
  selector: 'app-top-summmary',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatTableModule,
    MatProgressSpinnerModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    AsyncPipe
  ],
  templateUrl: './top-summmary.component.html',
  styleUrl: './top-summmary.component.scss'
})
export class TopSummmaryComponent implements OnInit, OnDestroy {
  voters: Voter[] = [];
  displayedColumns: string[] = ['voters', 'precinct', 'address', 'signature'];
  dataSource = new MatTableDataSource<HierarchyNode>();
  
  selectCatId: number = 0;
  selectedCatName: string = "";

  barangays: any[] = [];
  selectedBrgyId: number = 0;

  origTopCoordinators: any[] = [];
  topCoordinators: any[] = [];

  origCoordinators: any[] = [];
  coordinators: any[] = [];

  topCoordinatorsBrgy: any[] = [];
  coordinatorsBrgy: any[] = [];

  categories: any[] = [
    {id: 1, name: 'Top Coordinator'},
    {id: 2, name: 'Coordinator'}
  ]

  selectedTopCoor: any;
  selectedCoor: any;

  ctrlCat = new FormControl;
  ctrlHead = new FormControl;
  ctrlMember = new FormControl(true);
  ctrlTopDirect = new FormControl(false);
  ctrlCoorDirect = new FormControl(false);

  marginTop = 0;


  
  @ViewChild('printArea', {static: false}) printArea!: ElementRef;

  constructor(private brgySvc: BarangayService, 
    private hashSvc: HashService, 
    private cdRef: ChangeDetectorRef,
    private reportsSvc: ReportsService,
    public spinnerSvc: SpinnerService,
    private voterSvc: VoterService) {}
  
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }

  ngOnInit(): void {
    this.getAllBarangays();
    this.getTopCoordinators();
    this.getCoordinators();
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
          this.origTopCoordinators = response.data;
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
          this.origCoordinators = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        },
      });
    }

    onSelectBrgy(e: MatSelectChange) {
      this.selectedBrgyId = e.value;

      this.selectCatId = 0;
      this.selectedTopCoor = null;
      this.selectedCoor = null;

      
      this.ctrlCat.setValue(null);
      this.ctrlHead.reset();

      this.getTopSummary(e.value);

    }

    onSelectCategory(e: MatSelectChange) {
      this.selectCatId = e.value;
      this.selectedCatName = e.source.triggerValue;
     
      if (e.value == 1 || e.value == 5){       
        this.topCoordinators = this.origTopCoordinators;

        this.topCoordinatorsBrgy = this.topCoordinators.filter((top: any) => {
          return top.brgy == this.selectedBrgyId
        });
        
      }

      if (e.value == 2 || e.value == 6){
        this.coordinators = this.origCoordinators;
        this.coordinatorsBrgy = this.coordinators.filter((coor: any) => {
          return coor.brgy == this.selectedBrgyId
        });
      }

      this.ctrlMember.setValue(true);
      this.ctrlTopDirect.setValue(false);
      this.ctrlCoorDirect.setValue(false);
      
      this.cdRef.detectChanges();
    }

    onTopCoorChange(e: MatSelectChange) {
      this.selectedTopCoor = e.value;
    }

    onCoorChange(e: MatSelectChange) {
      this.selectedCoor = e.value;
    }

    getTopSummary(brgyId: number) {
      const token = this.hashSvc.getItem('auth_token') as string;
      const postData = {
        token: token,
        brgyId: brgyId
      };
      this.reportsSvc.getTopSummary(postData)
        .subscribe({
          next: (response: any) => {
            this.voters = response.data;
          },
          error: (error: HttpErrorResponse) => {
            console.error(error);
            
          }
        });
    }

    onGenerateSummary() {
      this.spinnerSvc.show();
      this.topCoordinators = this.voters.filter(voter => voter.category === 1).map(voter => ({
        id: voter.id,
        cat: voter.category,
        address: voter.address,
        name: `${voter.lastname} ${voter.firstname} ${voter.middle ? (' ' + voter.middle.charAt(0)) : ''}`
      }));

      const selectedTopId = this.selectCatId == 1 ? this.selectedTopCoor : this.selectedCoor;
      const votersMap = new Map<number, HierarchyNode>();

      this.voters.forEach(voter => {
        votersMap.set(voter.id, {
          id: voter.id,
          category: voter.category,
          topid: voter.top || null,
          coorid: voter.coordinator || null,
          leader: voter.leader || null,
          name: `<span class="legend">${voter.category == 2 ? 'C' : (voter.category == 3 ? 'FL' : (voter.category == 4 ? 'M' : (voter.category == 5 ? 'TD' : 'CD')))}</span> ${voter.lastname} ${voter.firstname} ${voter.middle ? (' ' + voter.middle.charAt(0)) : ''}`,
          directChildren: [],
          coordinators: [],
          familyLeaders: [],
          level: 0,
          address: voter.address,
          precinct: voter.precinct,
          displayName: `<span class="legend">${voter.category == 2 ? 'C' : 'T'}</span> ${voter.lastname} ${voter.firstname} ${voter.middle ? (' ' + voter.middle.charAt(0)) : ''}`
        });
      });

      
        this.voters.forEach(voter => {
          const node = votersMap.get(voter.id);
          if (!node) return;
            if (voter.top === selectedTopId) {
              node.level = 1;
              if (voter.category === 5) {
                if (!this.ctrlMember.value) {
                  votersMap.get(selectedTopId)?.directChildren.push(node);
                } else if (this.ctrlTopDirect) {
                  votersMap.get(selectedTopId)?.directChildren.push(node);
                }
              } else if (voter.category === 2) {
                if (!this.ctrlTopDirect.value) {
                  votersMap.get(selectedTopId)?.coordinators.push(node);
                }
              }
            }
            if (voter.coordinator && votersMap.has(voter.coordinator)) {
              node.level = 2;
              if (voter.category === 6) {
                if (!this.ctrlMember.value) {
                  votersMap.get(voter.coordinator)?.directChildren.push(node);
                } else if (this.ctrlCoorDirect.value) {
                  votersMap.get(voter.coordinator)?.directChildren.push(node);
                }
              } else if (voter.category === 3) {
                if (!this.ctrlCoorDirect.value) {
                  votersMap.get(voter.coordinator)?.familyLeaders.push(node);
                }
              }
            }
            if (!this.ctrlMember.value) {
              if (voter.leader && votersMap.has(voter.leader)) {
                node.level = 3;
                if (voter.category === 4) {
                  votersMap.get(voter.leader)?.directChildren.push(node);
                }
              }
            }
        });

      // Map to track numbering within each parent-child relationship
      const counters = new Map<number, Map<number, number>>();
      const hierarchy: HierarchyNode[] = [];
      
      const buildHierarchy = (node: HierarchyNode, level: number) => {
        node.level = level;

        // Initialize a counter for the parent if not already set
        if (!counters.has(node.id)) {
          counters.set(node.id, new Map<number, number>());
        }

        const countMap = counters.get(node.id)!;

        const assignNumbering = (child: HierarchyNode, category: number) => {
          if (!countMap.has(category)) {
            countMap.set(category, 1);
          }
          const currentCount = countMap.get(category)!;
          child.displayName = `${currentCount}. ${child.name}`;
          countMap.set(category, currentCount + 1);
        };

        hierarchy.push(node);

        // Number and build hierarchy recursively
        node.coordinators.forEach(coordinator => {
          assignNumbering(coordinator, 2);
          buildHierarchy(coordinator, level + 1);
        });

        node.familyLeaders.forEach(leader => {
          assignNumbering(leader, 3);
          buildHierarchy(leader, level + 1);
        });

        node.directChildren.forEach(direct => {
          assignNumbering(direct, direct.category);
          buildHierarchy(direct, level + 1);
        });
      };
      
      const rootNode = votersMap.get(selectedTopId);
      if (rootNode) buildHierarchy(rootNode, 0);

      
      
      setTimeout(() => {
        this.spinnerSvc.hide();
        this.dataSource.data = hierarchy;

        console.log(this.dataSource.data);
        
      }, 1000);
    }

    onPrintPreview() {
      setTimeout(() => {
        const printContents = this.printArea?.nativeElement.innerHTML;
        const marginHeight = this.marginTop || 0;
  
        const popupWin = window.open('', '_blank');
        if (popupWin) {
          popupWin.document.open();
          popupWin.document.write(`
            <html>
            <head>
              <title>Hierarchical Report - Encoding System</title>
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
  
                 .cdk-column-signature {
                   min-width: 150px;
                 }

                }
  
                  table {
                    font-family: "Roboto", serif;
                    font-size: 16px;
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

                  .legend {
                    font-size: 10px;
                    vertical-align: super;
                    font-weight: 500;
                    color: #004718;
                  }

                  .table-legend {
                     font-size: 12px;
                     width: 350px;
                  }

                  .brgy-name {
                  color: #000;
                  font-size: 32px;
                  font-weight: 700;
                }

                .title {
                  color: #000;
                  font-size: 22px;
                  text-transform: uppercase;
                }
  
                /*Add any additional print styles here */
                table { width: 100%; border-collapse: collapse; }
                .main-table th, .main-table td { border: 1px solid black; padding: 8px; text-align: left; }
              </style>
              <script>
              function updateMargin() {
                  const marginInput = document.getElementById('marginInput');
                  const div = document.getElementById('spacer');
                  const newHeight = marginInput.value + 'px';
                  div.style.height = newHeight;
                  document.documentElement.style.setProperty('--spacer-height', newHeight);
                }
            </script>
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
                <td class="table-letter-head">
                  ALYANSA SANG PUMULUYONG<br>TALISAYNON(APT)
                </td>
              </tr>
              <tr>
              <td></td>
                <td class="table-letter-head brgy-name">
                  ${this.selectedCatName.toUpperCase()}
                </td>
              </tr>
              <tr style="margin-bottom: 5px;">
              <td></td>
                <td class="table-letter-head title">
                  Hierarchical Report
                </td>
              </tr>
            </table>
              ${printContents}
              <table class="table-legend" style="border: none; margin-top: 12px;">
                <tr>
                  <td colspan="2" style="font-size: 14px !important; font-weight: 500 !important;">Legend</td>
                </tr>
                <tr>
                  <td>T - Top Coordinator</td>
                  <td>C - Coordinator</td>
                </tr>
                <tr>
                  <td>FL - Family Leader</td>
                  <td>M - Member</td>
                </tr>
                <tr>
                  <td>TD - Top Coordinator Direct</td>
                  <td>CD - Coordinator Direct</td>
                </tr>
              </table>
            </body>
            </html>
          `);
        } else {
          console.error('Popup window failed to open.');
        }
      }, 500);
    }
}
