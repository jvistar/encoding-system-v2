import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './encoder/home/home.component';
import { EncodedComponent } from './encoder/encoded/encoded.component';
import { EncodeComponent } from './encoder/encode/encode.component';
import { EncodedTreeViewComponent } from './encoder/encoded-tree-view/encoded-tree-view.component';
import { HistoryComponent } from './encoder/history/history.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { SettingsComponent } from './admin/settings/settings.component';
import { UnassignedVotersComponent } from './encoder/unassigned-voters/unassigned-voters.component';
import { VotersComponent } from './admin/voters/voters.component';
import { NewEncodeComponent } from './encoder/new-encode/new-encode.component';
import { RoleGuard } from './shared/guards/role.guard';
import { PendingEditsComponent } from './admin/pending-edits/pending-edits.component';
import { PendingDeletesComponent } from './admin/pending-deletes/pending-deletes.component';
import { VotersAssignmentComponent } from './encoder/voters-assignment/voters-assignment.component';
import { EncodingSummmaryComponent } from './admin/reports/encoding-summmary/encoding-summmary.component';
import { TopSummmaryComponent } from './admin/reports/top-summmary/top-summmary.component';
import { ImportedVotersComponent } from './admin/imported-voters/imported-voters.component';
import { AttendanceComponent } from './admin/reports/attendance/attendance.component';
import { BarangaySummaryComponent } from './admin/reports/barangay-summary/barangay-summary.component';
import { OrphanedVotersComponent } from './admin/orphaned-voters/orphaned-voters.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'auth' },

    { path: 'auth', component: LoginComponent, title: 'Login' },
  
    {
      path: 'admin',
      loadComponent: () => import('./admin/admin.component').then(m => m.AdminComponent),
      canActivate: [RoleGuard], 
      data: { roles: ['admin'] },
      children: [
        { path: '', pathMatch: 'full', redirectTo: 'dashboard' }, // Default redirect to dashboard
        { path: 'dashboard', component: DashboardComponent, outlet: 'admin', title: 'Dashboard' },
        { path: 'edit-requests', component: PendingEditsComponent, outlet: 'admin', title: 'Edit Requests' },
        { path: 'deletion-request', component: PendingDeletesComponent, outlet: 'admin', title: 'Deletion Requests' },
        { path: 'encoded-tree', component: VotersComponent, outlet: 'admin', title: 'Encoded - Tree View' },
        { path: 'orphaned-voters', component: OrphanedVotersComponent, outlet: 'admin', title: 'Orphaned Voters' },
        { path: 'settings', component: SettingsComponent, outlet: 'admin', title: 'Settings' },
        {
          path: 'report',
          outlet: 'admin',
          children: [
            { path: 'attendance', component: AttendanceComponent, title: 'Attendance' },
            { path: 'encoding-summary', component: EncodingSummmaryComponent, title: 'Encoding Summary'},
            { path: 'tops-summary', component: TopSummmaryComponent, title: 'Top\s Members Summary'},
            { path: 'barangay-summary', component: BarangaySummaryComponent, title: 'Barangay Summary'},
          ]
        }
      ]
    },
    {
      path: 'encoder',
      loadComponent: () => import('./encoder/encoder.component').then(m => m.EncoderComponent),
      title: 'Encoder',
      canActivate: [RoleGuard],  // Add the RoleGuard
      data: { roles: ['encoder'] },  // Encoder role access only
      children: [
        { path: '', pathMatch: 'full', redirectTo: 'home' }, // Default redirect to home
        { path: 'home', component: HomeComponent, outlet: 'encoder', title: 'Home' },
        { path: 'encoded', component: EncodedComponent, outlet: 'encoder', title: 'Encoded - Table View' },
        { path: 'encoded-tree', component: EncodedTreeViewComponent, outlet: 'encoder', title: 'Encoded - Tree View' },
        { path: 'encode', component: EncodeComponent, outlet: 'encoder', title: 'Encode' },
        { path: 'new-encode', component: NewEncodeComponent, outlet: 'encoder', title: 'New Encode' },
        { path: 'voters-assignment', component: VotersAssignmentComponent, outlet: 'encoder', title: 'Voter\'s Category Assignment' },
        { path: 'imported-voters', component: ImportedVotersComponent, outlet: 'encoder', title: 'Imported Voters' },
        { path: 'history', component: HistoryComponent, outlet: 'encoder', title: 'History' },
      ]
    },
  { path: '**', redirectTo: '/auth' },
];
