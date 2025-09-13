import { NestedTreeControl } from '@angular/cdk/tree';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTreeModule, MatTreeNestedDataSource } from '@angular/material/tree'
import { RouterLink } from '@angular/router';
import { VoterService } from '../../shared/services/voter.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { Ivoter } from '../../shared/models/ivoter';
import { HttpErrorResponse } from '@angular/common/http';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { HashService } from '../../shared/services/hash.service';
import { Iuser } from '../../shared/models/iuser';
import { SpinnerService } from '../../shared/services/spinner.service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { BarangayService } from '../../shared/services/barangay.service';
import { TreeNode } from '../../shared/models/tree-node.model';
import { extractIds } from '../../shared/utils/extract-ids';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmComponent } from '../../shared/modal/confirm/confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';

/* export interface TreeNode {
  id: number;
  name: string;
  brgyId?: number;
  cat: string;
  children?: TreeNode[];
} */

interface FlatNode {
  expandable: boolean;
  name: string;
  level: number;
}
@Component({
  selector: 'app-encoded-tree-view',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, 
    MatProgressSpinnerModule, MatMenuModule, AsyncPipe,
    MatIconModule, RouterLink, MatButtonModule, MatTooltipModule, MatTreeModule],
  templateUrl: './encoded-tree-view.component.html',
  styleUrl: './encoded-tree-view.component.scss',
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({ height: '0px', opacity: 0 })),
      state('expanded', style({ height: '*', opacity: 1 })),
      transition('collapsed <=> expanded', animate('300ms ease-out'))
    ])
  ]
})
export class EncodedTreeViewComponent implements OnInit, OnDestroy {
  user: Iuser;
  treeControl = new NestedTreeControl<TreeNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<TreeNode>();

  originalSource = new MatTreeNestedDataSource<TreeNode>();

  barangays: any = [];

  selectedBrgyId: number = 0;
  selectedBrgyName: string = 'All Barangay';

  filteredData: TreeNode[] = [];

  voters: any = [];

  constructor(
    private voterSvc: VoterService, 
    private brgySvc: BarangayService,
    private hashSvc: HashService, 
    public spinnerSvc: SpinnerService,
    private confirmDialog: MatDialog,
    private matSnackBar: MatSnackBar,
  ) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    
        this.user = {
          id: userInfo.id,
          firstname: userInfo.name.split(',')[0],
          lastname: userInfo.name.split(',')[2],
          mi: userInfo.name.split(',')[3],
          name: userInfo.name,
          level: userInfo.level,
        };
  }
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }

  ngOnInit(): void {
    this.getAllVoters();
    this.getAllBarangays();
  }

  getAllBarangays() {
    this.brgySvc.getAllBarangays()
      .subscribe({
        next: (response: any) => {
          this.barangays = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          
        }
      });
  }

  getAllVoters() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;
    this.voterSvc.getAllVoters(token).subscribe({
      next: (response: IServerResponse) => {
        this.voters = response.data as Ivoter[];
        this.filteredData = this.transformToTree(this.voters);
        this.dataSource.data = this.filteredData;
        
        //this.dataSource.data = this.transformToTree(response.data as Ivoter[]);
        this.originalSource.data = this.transformToTree(response.data as Ivoter[]); 
        this.spinnerSvc.hide();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.spinnerSvc.hide();
      }
    });
  }

  transformToTree(voters: Ivoter[]): TreeNode[] {
    const tree: TreeNode[] = [];
    const topMap = new Map<number, TreeNode>();
    const coordinatorMap = new Map<number, TreeNode>();
    const leaderMap = new Map<number, TreeNode>();
  
    // 🔹 NEW: Add maps for top directs and coordinator directs
    const topDirectMap = new Map<number, TreeNode>();
    const coordDirectMap = new Map<number, TreeNode>();
  
    // Step 1: Process Top Coordinators
    voters.forEach(voter => {
      if (voter.categoryname === 'Top Coordinator') {
        const topNode: TreeNode = {
          id: voter.id,
          brgyId: voter.brgyid,
          catId: voter.categoryid,
          cat: voter.categoryname,
          barangay: voter.brgyname,
          name: voter.lastname + ', ' + voter.firstname + (voter.middle ? ' ' + voter.middle : ''),
          firstname: voter.firstname,
          lastname: voter.lastname,
          children: []
        };
        topMap.set(voter.id, topNode);
        tree.push(topNode);
      }
    });
  
    // Step 2: Process Top Directs
    voters.forEach(voter => {
      if (voter.categoryname === 'Top Direct' && voter.categoryid === 5 && voter.topid) {
        const topNode = topMap.get(voter.topid);
        if (topNode) {
          // 🔹 NEW: Top Direct as a potential parent node
          const topDirectNode: TreeNode = {
            id: voter.id,
            cat: voter.categoryname,
            catId: voter.categoryid,
            barangay: voter.brgyname,
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? ' ' + voter.middle : ''),
            firstname: voter.firstname,
            lastname: voter.lastname,
            children: []
          };
          topDirectMap.set(voter.id, topDirectNode); // 🔹 NEW
          topNode.children?.push(topDirectNode);
        }
      }
    });
  
    // Step 3: Process Coordinators
    voters.forEach(voter => {
      if (voter.categoryname === 'Coordinator' && voter.topid) {
        const topNode = topMap.get(voter.topid);
        if (topNode) {
          const coordinatorNode: TreeNode = {
            id: voter.id,
            cat: voter.categoryname,
            catId: voter.categoryid,
            barangay: voter.brgyname,
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? ' ' + voter.middle : ''),
            firstname: voter.firstname,
            lastname: voter.lastname,
            children: []
          };
          coordinatorMap.set(voter.id, coordinatorNode);
          topNode.children?.push(coordinatorNode);
        }
      }
    });
  
    // Step 4: Process Coordinator Directs
    voters.forEach(voter => {
      if (voter.categoryname === 'Coordinator Direct' && voter.categoryid === 6 && voter.coordinatorid) {
        // 🔹 NEW: Can belong to Coordinator OR Top Direct
        const parent = coordinatorMap.get(voter.coordinatorid) || topDirectMap.get(voter.coordinatorid);
        if (parent) {
          const coordDirectNode: TreeNode = {
            id: voter.id,
            cat: voter.categoryname,
            catId: voter.categoryid,
            barangay: voter.brgyname,
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? ' ' + voter.middle : ''),
            firstname: voter.firstname,
            lastname: voter.lastname,
            children: []
          };
          coordDirectMap.set(voter.id, coordDirectNode); // 🔹 NEW
          parent.children?.push(coordDirectNode);
        }
      }
    });
  
    // Step 5: Process Leaders
    voters.forEach(voter => {
      if (voter.categoryname === 'Leader' && voter.coordinatorid) {
        // 🔹 NEW: Parent can be Coordinator, CoordDirect, or TopDirect
        const parent =
          coordinatorMap.get(voter.coordinatorid) ||
          coordDirectMap.get(voter.coordinatorid) ||
          topDirectMap.get(voter.coordinatorid);
        if (parent) {
          const leaderNode: TreeNode = {
            id: voter.id,
            catId: voter.categoryid,
            cat: voter.categoryname,
            barangay: voter.brgyname,
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? ' ' + voter.middle : ''),
            firstname: voter.firstname,
            lastname: voter.lastname,
            children: []
          };
          leaderMap.set(voter.id, leaderNode);
          parent.children?.push(leaderNode);
        }
      }
    });
  
    // Step 6: Process Members
    voters.forEach(voter => {
      if (voter.categoryname === 'Member' && voter.leaderid) {
        const leaderNode = leaderMap.get(voter.leaderid);
        if (leaderNode) {
          const memberNode: TreeNode = {
            id: voter.id,
            cat: voter.categoryname,
            catId: voter.categoryid,
            barangay: voter.brgyname,
            name: voter.lastname + ', ' + voter.firstname + (voter.middle ? ' ' + voter.middle : ''),
            firstname: voter.firstname,
            lastname: voter.lastname
          };
          leaderNode.children?.push(memberNode);
        }
      }
    });
  
    return tree;
  }
  

  hasChild = (_: number, node: TreeNode) => !!node.children && node.children.length > 0;

  isExpanded(node: any): boolean {
    return this.treeControl.isExpanded(node);
  }
  
  onSelectBrgy(e: any) {
    if (e.id == 0) {
      
      this.selectedBrgyName = 'All Barangay';
      this.selectedBrgyId = 0;
      this.dataSource.data = this.originalSource.data;
      return;
    }

    this.selectedBrgyId = e.id;
    this.selectedBrgyName = 'Brgy. ' + e.name;

    const voters = this.originalSource.data;
    
    this.filterVotersByBrgy(voters);
  }

  filterVotersByBrgy(voters: any) {

    if (this.selectedBrgyId != 0) {
      const filteredVotersByBrgy = voters.filter((voter: any) => voter.brgyId == this.selectedBrgyId);
      this.dataSource.data = filteredVotersByBrgy;
    } else {
      this.dataSource.data = voters;
    }
  }


  applyFilter(searchText: string) {
    if (!searchText.trim()) {
      this.filteredData = [...this.originalSource.data]; // Reset tree if search is empty
      this.treeControl.collapseAll(); // Collapse all nodes when empty

      
    } else {
      const lowerCaseSearch = searchText.toLowerCase();
      this.filteredData = this.filterTreeNodes(this.originalSource.data, lowerCaseSearch);
  
      this.treeControl.collapseAll(); // Collapse everything before expanding matches
      this.expandTree(this.filteredData); // Expand only matched nodes
    }


    this.filterVotersByBrgy(this.filteredData);
  }
  
  // Recursively filter tree nodes while maintaining hierarchy
  filterTreeNodes(nodes: TreeNode[], searchText: string): TreeNode[] {
    if (!nodes) return [];
  
    return nodes
      .map(node => {
        if (!node || !node.name) return null;

        const lowerFilter = searchText.toLowerCase();
        const fullName1 = `${node.lastname} ${node.firstname}`.toLowerCase();
        const fullName2 = `${node.firstname} ${node.lastname}`.toLowerCase();
  
        const hasMatch = node.lastname?.toLowerCase().startsWith(lowerFilter) ||
                         node.firstname?.toLowerCase().startsWith(lowerFilter) ||
                         fullName1.toLowerCase().startsWith(searchText) || 
                         fullName2.toLowerCase().startsWith(searchText);
        const filteredChildren = node.children ? this.filterTreeNodes(node.children, searchText) : [];
  
        return hasMatch || filteredChildren.length > 0 ? { ...node, children: filteredChildren } : null;
      })
      .filter(node => node !== null) as TreeNode[];
  }
  
  expandTree(nodes: TreeNode[]) {
    nodes.forEach(node => {
      this.treeControl.expand(node); // Expand matched node
      if (node.children?.length) {
        this.expandTree(node.children); // Expand its matching children
      }
    });
  }

  refresh() {
    this.dataSource = new MatTreeNestedDataSource<TreeNode>();
    this.originalSource = new MatTreeNestedDataSource<TreeNode>();
    this.barangays= [];
    this.selectedBrgyId = 0;
    this.selectedBrgyName = 'All Barangay';
    this.filteredData = [];
    this.voters = [];
    
    this.getAllVoters();
    this.getAllBarangays();
  }

  onDeleteVoter(voter: any) {
    const confirm = this.confirmDialog.open(ConfirmComponent, {
      width: '500px',
      data: {
        title: 'Confirm Delete',
        body: `Are you sure you want to delete this voter? Voters under her/him will also be deleted. Action cannot be undone.`,
        yesBtn: 'CONFIRM',
        noBtn: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((result: number) => {
      if (result == 1) {
        this.deleteVoter(voter);
      }
    });
  }

  deleteVoter(voter: any) {
    const token = this.hashSvc.getItem('auth_token') as string;
    const user = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    const ids = extractIds(voter);

    const postData = {
      token: token,
      payLoad: {
        data: ids,
        user: user
      }
    }

    this.spinnerSvc.show();
    this.voterSvc.deleteVoters(postData).subscribe({
      next: (response: IServerResponse) => {
        this.matSnackBar.open(response.message, 'OK', { duration: 3000 });
        this.spinnerSvc.hide();
        
        this.refresh();
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        this.spinnerSvc.hide();
      },
    });
    
  }
  
}
