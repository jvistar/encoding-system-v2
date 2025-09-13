import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { NestedTreeControl } from '@angular/cdk/tree';
import { Component, DoCheck, ElementRef, IterableDiffers, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTreeModule, MatTreeNestedDataSource } from '@angular/material/tree';
import { RouterLink } from '@angular/router';
import { VoterService } from '../../shared/services/voter.service';
import { HashService } from '../../shared/services/hash.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { Ivoter } from '../../shared/models/ivoter';
import { HttpErrorResponse } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { IBarangay } from '../../shared/models/ibarangay';
import { BarangayService } from '../../shared/services/barangay.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ExportTreeExcelService } from '../../shared/services/export-tree-excel.service';
import { TreeNode } from '../../shared/models/tree-node.model';
import { MatDialog } from '@angular/material/dialog';
import { PromptPasswordComponent } from './prompt-password/prompt-password.component';
import { Iuser } from '../../shared/models/iuser';
import { SpinnerService } from '../../shared/services/spinner.service';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { MatMenuModule } from '@angular/material/menu';

interface TableVoter {
  topCoordinator: string;
  coordinator: string;
  familyMember: string;
  member: string;
}
interface HierarchyItem {
  cat: string;
  name: string;
  children?: HierarchyItem[];
}
@Component({
  selector: 'app-voters',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatTreeModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatTableModule
  ],
  templateUrl: './voters.component.html',
  styleUrl: './voters.component.scss',
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({ height: '0px', opacity: 0 })),
      state('expanded', style({ height: '*', opacity: 1 })),
      transition('collapsed <=> expanded', animate('300ms ease-out')),
    ]),
  ],
})
export class VotersComponent implements OnInit, OnDestroy {
  curUser: Iuser;
  isLoading = false;
  barangays: IBarangay[] = [];
  selectedBrgyId: any = 0;
  selectedBrgyName: string = "";

  voters: Ivoter[] = [];
  treeControl = new NestedTreeControl<TreeNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<TreeNode>();


  displayedColumns: string[] = ['topCoordinator', 'coordinator', 'familyMember', 'member'];
  tableDataSource: MatTableDataSource<TableVoter> = new MatTableDataSource();

  displayedColumns2: string[] = ['topCoordinator', 'coordinator', 'leader', 'member'];
  dataSource2 = new MatTableDataSource<any>([]);


  viewType: string = "tree";

  categoryCounts = {
    topCoordinators: 0,
    coordinators: 0,
    familyLeaders: 0,
    members: 0,
  };

  private differ: any;

  flattenedData: any[] = [];

  @ViewChild('printArea') printArea!: ElementRef;
  
  constructor(private voterSvc: VoterService, private hashSvc: HashService, public spinnerSvc: SpinnerService,
    private exportService: ExportTreeExcelService, private matDialog: MatDialog,
    private brgySvc: BarangayService, private iterableDiffers: IterableDiffers) {

      const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
      
          this.curUser = {
            id: userInfo.id,
            firstname: userInfo.name.split(',')[0],
            lastname: userInfo.name.split(',')[2],
            mi: userInfo.name.split(',')[3],
            name: userInfo.name,
            username: userInfo.username,
            level: userInfo.level
          };

      this.differ = this.iterableDiffers.find([]).create();
    }

  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }

  ngOnInit(): void {
    this.getAllVoters();
    this.getAllBarangays();
  }

  getAllVoters() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getAllVoters(token).subscribe({
      next: (response: IServerResponse) => {
        const filteredVoters = (response.data as Ivoter[]).filter(
          (voter) => voter.brgyid === this.selectedBrgyId
        );

        this.categoryCounts = {
          topCoordinators: 0,
          coordinators: 0,
          familyLeaders: 0,
          members: 0,
        };

        this.voters = [...filteredVoters];

        filteredVoters.forEach((voter) => {
          switch (voter.categoryname) {
            case 'Top Coordinator':
              this.categoryCounts.topCoordinators++;
              break;
            case 'Coordinator':
              this.categoryCounts.coordinators++;
              break;
            case 'Leader':
              this.categoryCounts.familyLeaders++;
              break;
            case 'Member':
            case 'Top Direct':
            case 'Coordinator Direct':
              this.categoryCounts.members++;
              break;
          }
        });

        if (this.viewType === 'tree') {
          
          this.toTreeView(filteredVoters);
        } else if (this.viewType === 'table') {
          this.toTableView(filteredVoters);
        } else {
          this.toTreeView(filteredVoters);
        }
        
        this.spinnerSvc.hide();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.spinnerSvc.hide();
      }
    });
  }

  toTableView(voters: Ivoter[]) {

    const topCoordinators = voters.filter(v => v.categoryname?.toLowerCase() === 'top coordinator');
    const coordinators = voters.filter(v => v.categoryname?.toLowerCase() === 'coordinator');
    const familyMembers = voters.filter(v => v.categoryname?.toLowerCase() === 'leader');
    const members = voters.filter(v => v.categoryname?.toLowerCase() === 'member' || v.categoryname?.toLowerCase() === 'top direct' || v.categoryname?.toLowerCase() === 'coordinator direct');

    // Use the longest available list to ensure enough rows are generated
    const maxLength = Math.max(topCoordinators.length, coordinators.length, familyMembers.length, members.length);
    
    const tableData = Array.from({ length: maxLength }).map((_, index) => ({
      topCoordinator: this.getNameById(topCoordinators, topCoordinators[index]?.id) || '',
      coordinator: this.getNameById(coordinators, coordinators[index]?.id) || '',
      familyMember: this.getNameById(familyMembers, familyMembers[index]?.id) || '',
      member: members[index] ? `${members[index].lastname}, ${members[index].firstname} ${members[index].middle ? (' '+ members[index].middle.charAt(0)) : ''}${members[index].categoryid == 5 || members[index].categoryid == 6 ? '**' : ''}` : ''
    }));

    // Assign the array of TableVoter to MatTableDataSource
    
    this.tableDataSource = new MatTableDataSource<TableVoter>(tableData);
  }

  toTreeView(filteredVoters: Ivoter[]) {
    this.dataSource.data = this.transformToTree(filteredVoters);
    this.flattenData(filteredVoters);
    
  }

  getNameById(voterList: Ivoter[], id: number | any): string {
    if (!id) return '';
    const person = voterList.find(voter => voter.id === id);
    return person ? `${person.lastname}, ${person.firstname} ${person.middle ? (' '+ person.middle.charAt(0)) : ''}` : '';
  }
  

  getAllBarangays() {
    this.brgySvc.getAllBarangays().subscribe({
      next: (response: IServerResponse) => {
        this.barangays = response.data;

        this.selectedBrgyId = this.barangays[0].id;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  transformToTree(voters: Ivoter[]): TreeNode[] {
    const tree: TreeNode[] = [];
    const topMap = new Map<number, TreeNode>();
    const coordinatorMap = new Map<number, TreeNode>();
    const leaderMap = new Map<number, TreeNode>();

    // Step 1: Process all Top Coordinators
    voters.forEach((voter) => {
      if (voter.categoryname === 'Top Coordinator') {
        const topNode: TreeNode = {
          id: voter.id,
          brgyId: voter.brgyid,
          cat: voter.categoryname,
          barangay: voter.brgyname,
          name: voter.lastname + ', ' + voter.firstname + (voter.middle ? (' ' + voter.middle.charAt(0)) : ''),
          firstname: voter.firstname,
          lastname: voter.lastname, 
          children: [],
        };
        topMap.set(voter.id, topNode);
        tree.push(topNode);
      } 
    });

    voters.forEach((voter) => { // top direct
      if (voter.categoryname == 'Top Direct' && voter.categoryid == 5 && voter.topid) {
        const topNode = topMap.get(voter.topid);
        if (topNode) {
          const memberNode: TreeNode = {
            id: voter.id,
            cat: '',
            barangay: voter.brgyname,
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? (' ' + voter.middle.charAt(0)) : '') + ' **',
            firstname: voter.firstname,
            lastname: voter.lastname
          };
          topNode.children?.push(memberNode);
        }
      }
    });

    // Step 2: Process Coordinators
    voters.forEach((voter) => {
      if (voter.categoryname === 'Coordinator' && voter.topid) {
        const topNode = topMap.get(voter.topid);
        if (topNode) {
          const coordinatorNode: TreeNode = {
            id: voter.id, 
            cat: voter.categoryname, 
            barangay: voter.brgyname, 
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? (' ' + voter.middle.charAt(0)) : ''),
            firstname: voter.firstname,
            lastname: voter.lastname, 
            children: [],
          };
          coordinatorMap.set(voter.id, coordinatorNode);
          topNode.children?.push(coordinatorNode);
        }
      }
    });

    voters.forEach((voter) => { //coordinator direct
      if ((voter.categoryname == 'Coordinator Direct' && voter.categoryid == 6) && voter.coordinatorid) {
        const coorNode = coordinatorMap.get(voter.coordinatorid);
        if (coorNode) {
          const memberNode: TreeNode = {
            id: voter.id,
            cat: '',
            barangay: voter.brgyname,
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? (' ' + voter.middle.charAt(0)) : '') + ' **',
            firstname: voter.firstname,
            lastname: voter.lastname
          };
          coorNode.children?.push(memberNode);
        }
      }
    });

    // Step 3: Process Leaders
    voters.forEach((voter) => {
      if (voter.categoryname === 'Leader' && voter.coordinatorid) {
        const coordinatorNode = coordinatorMap.get(voter.coordinatorid);
        if (coordinatorNode) {
          const leaderNode: TreeNode = {
            id: voter.id, 
            cat: voter.categoryname,
            barangay: voter.brgyname, 
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? (' ' + voter.middle.charAt(0)) : ''),
            firstname: voter.firstname,
            lastname: voter.lastname, 
            children: [],
          };
          leaderMap.set(voter.id, leaderNode);
          coordinatorNode.children?.push(leaderNode);
        }
      }
    });

    // Step 4: Process Members
    voters.forEach((voter) => {
      if (voter.categoryname === 'Member' && voter.leaderid) {
        const leaderNode = leaderMap.get(voter.leaderid);
        if (leaderNode) {
          const memberNode: TreeNode = {
            id: voter.id, 
            cat: voter.categoryname,
            barangay: voter.brgyname, 
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? (' ' + voter.middle.charAt(0)) : ''),
            firstname: voter.firstname,
            lastname: voter.lastname  
          };
          leaderNode.children?.push(memberNode);
        }
      }
    });
    
    
    this.flattenData(tree);
    this.dataSource2.data = this.flattenedData;

    return tree;
  }

  hasChild = (_: number, node: TreeNode) => !!node.children && node.children.length > 0;

  isExpanded(node: any): boolean {
    return this.treeControl.isExpanded(node);
  }


  onBarangayChange(event: any) {
    this.selectedBrgyName = event.source.triggerValue;
    //this.isLoading = true;
    this.selectedBrgyId = event.value;
    this.getAllVoters();
  }

  toogleView(view: string) {
    this.viewType = view;

    this.getAllVoters();
  }

  flattenData(data: any) {
    this.flattenedData = [];
    data.forEach((topCoordinator: any) => {
      const topChildren = topCoordinator.children || []; // Default to empty array if undefined
      if (topChildren.length === 0) {
        this.flattenedData.push({
          topCoordinator: topCoordinator.name,
          coordinator: '',
          leader: '',
          member: ''
        });
      } else {
        topChildren.forEach((coordinator: any) => {
          const coordinatorChildren = coordinator.children || []; // Default to empty array if undefined
          if (coordinatorChildren.length === 0) {
            this.flattenedData.push({
              topCoordinator: topCoordinator.name,
              coordinator: coordinator.name,
              leader: '',
              member: ''
            });
          } else {
            coordinatorChildren.forEach((leader: any) => {
              const leaderChildren = leader.children || []; // Default to empty array if undefined
              if (leaderChildren.length === 0) {
                this.flattenedData.push({
                  topCoordinator: topCoordinator.name,
                  coordinator: coordinator.name,
                  leader: leader.name,
                  member: ''
                });
              } else {
                leaderChildren.forEach((member: any) => {
                  this.flattenedData.push({
                    topCoordinator: topCoordinator.name,
                    coordinator: coordinator.name,
                    leader: leader.name,
                    member: member.name
                  });
                });
              }
            });
          }
        });
      }
    });
  }

  export() {
    switch (this.viewType) {
      case 'tree':
        this.exportToExcel();
        break;
      case 'table':
        this.exportToExcel2();
        break;
    }
  }

  exportToExcel(): void {
    this.matDialog.open(PromptPasswordComponent, {
      data: {
        data: this.dataSource2.data,
        brgyname: this.selectedBrgyName
      },
      width: '350px',
      disableClose: true
    });
  }

  exportToExcel2(): void {
    this.matDialog.open(PromptPasswordComponent, {
      data: {
        data: this.tableDataSource.data,
        brgyname: this.selectedBrgyName
      },
      width: '350px',
      disableClose: true
    });
  }
}
