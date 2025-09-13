import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ConfirmComponent } from '../shared/modal/confirm/confirm.component';
import { HashService } from '../shared/services/hash.service';
import { Iuser } from '../shared/models/iuser';
import { LoginService } from '../shared/services/login.service';
import { IServerResponse } from '../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MyEncoderAccountComponent } from '../encoder/my-encoder-account/my-encoder-account.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    MatExpansionModule,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {
  user: Iuser;

  collapse: boolean = false;

  constructor(
    private matDialog: MatDialog,
    private hashSvc: HashService,
    private router: Router,
    private loginSvc: LoginService,
    private activatedRoute: ActivatedRoute
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const outlets = this.activatedRoute.snapshot.firstChild?.children[0]?.outlet;
        if (!outlets && event.url === '/admin') {
          this.router.navigate([{ outlets: { admin: ['dashboard'] } }], { relativeTo: this.activatedRoute });
        }
      }
    });

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name
    };

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (event.url == "/admin/(admin:report/tops-summary)" 
          || event.url == "/admin/(admin:report/tops-summary)" 
          || event.url == "/admin/(admin:report/attendance)"
          || event.url == "/admin/(admin:report/barangay-summary)") {
          this.collapse = true;
        }
      }
    });

  }

  logout() {
    const dialog = this.matDialog.open(ConfirmComponent, {
      data: {
        title: 'Confirm Logout',
        body: 'Do you want to logout?',
        yesBtn: 'Yes',
        noBtn: 'Cancel',
      },
      width: '364px',
    });

    const token = this.hashSvc.getItem('auth_token') as string;
  
    const postData = {
      data: this.user,
      user: this.user,
      token: token
    };

    dialog.afterClosed().subscribe((response: any) => {
      if (response === 1) {
        this.loginSvc.logout(postData).subscribe({
          next: (response: IServerResponse) => {
            if (response.status == 200) {
              this.hashSvc.removeItem('user');
              this.hashSvc.removeItem('auth_token');
      
              this.router.navigate(['/']);
            }
          },
          error: (error: HttpErrorResponse) => {
            console.error(error);
          }
        });
      }
    });
  }

  openUserDetail() {
    this.matDialog.open(MyEncoderAccountComponent, {
      width: '450px'
    });
  }
}
