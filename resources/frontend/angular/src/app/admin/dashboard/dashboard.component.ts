import { CommonModule } from '@angular/common';
import { Component, DoCheck, KeyValueDiffer, KeyValueDiffers, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CustomProgressBarComponent } from '../../shared/custom-progress-bar/custom-progress-bar.component';
import { Iuser } from '../../shared/models/iuser';
import { HashService } from '../../shared/services/hash.service';
import { Ihome } from '../../shared/models/ihome';
import { HomeService } from '../../shared/services/home.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    CustomProgressBarComponent,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, DoCheck {
  today: Date = new Date();
  user: Iuser;
  loading = true;
  private differ: KeyValueDiffer<any, any>;

  homeData: Ihome = {
    tops: 0,
    coords: 0,
    leaders: 0,
    members: 0,
    unassigned: 0,
    encoded: 0,
    total: 0,
    dateFirstEncoded: 0,
    dateFirstEncodedByUser: 0,
  };

  constructor(private hashSvc: HashService, private homeSvc: HomeService,private differs: KeyValueDiffers) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.differ = this.differs.find({}).create();

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
      level: userInfo.level
    };
  }

  ngOnInit(): void {
    this.getEncoded();
  }

  ngDoCheck() {
    // Check for differences between current and previous homeData states
    const changes = this.differ.diff(this.homeData);

    if (changes) {
      this.loading = false; // Stop showing spinner when data is updated
    }
  }

  getEncoded() {
    const data = this.user;

    this.homeSvc.getEncoded(data)
      .subscribe({
        next: (response: IServerResponse) => {
          this.homeData = response.data as any;
          console.log(this.homeData);
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        }
      });
  }
}
