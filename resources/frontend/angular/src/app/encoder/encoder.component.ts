import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Iuser } from '../shared/models/iuser';
import { HashService } from '../shared/services/hash.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmComponent } from '../shared/modal/confirm/confirm.component';
import { Location } from '@angular/common';
import { MyEncoderAccountComponent } from './my-encoder-account/my-encoder-account.component';
import { LoginService } from '../shared/services/login.service';
import { IServerResponse } from '../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { SpinnerService } from '../shared/services/spinner.service';
import { SpinnerComponent } from '../shared/spinner/spinner.component';

@Component({
  selector: 'app-encoder',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    MatIconModule,
    MatListModule,
    MatButtonModule
  ],
  templateUrl: './encoder.component.html',
  styleUrl: './encoder.component.scss',
})
export class EncoderComponent implements OnInit{
  user: Iuser;
  constructor(
    private hashSvc: HashService,
    private matDialog: MatDialog,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private loginSvc: LoginService,
  ) {
    

    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const outlets = this.activatedRoute.snapshot.firstChild?.children[0]?.outlet;
        if (!outlets && event.url === '/encoder') {
          this.router.navigate([{ outlets: { encoder: ['home'] } }], { relativeTo: this.activatedRoute });
        }
      }
    });

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
    };
  }
  ngOnInit(): void {
    const token = this.hashSvc.getItem('auth_token') as string;

    console.log(token);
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
        })
      }
    });
  }

  openUserDetail() {
    this.matDialog.open(MyEncoderAccountComponent, {
      width: '450px'
    });
  }
}
