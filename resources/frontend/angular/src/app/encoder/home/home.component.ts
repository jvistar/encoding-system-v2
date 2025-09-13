import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { CustomProgressBarComponent } from "../../shared/custom-progress-bar/custom-progress-bar.component";
import { HomeService } from '../../shared/services/home.service';
import { IServerResponse } from '../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { Ihome } from '../../shared/models/ihome';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { Iuser } from '../../shared/models/iuser';
import { HashService } from '../../shared/services/hash.service';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, 
    MatCardModule, CommonModule,
    MatProgressBarModule, CustomProgressBarComponent, DecimalPipe, DatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  today: Date = new Date();
  user: Iuser;
  brgyData: any;

  parseInt = parseInt;

  encoded: number = 0;
  total: number = 0;

  homeData: Ihome = {
    tops: 0,
    coords: 0,
    leaders: 0,
    members: 0,
    unassigned: 0,
    dateFirstEncoded: 0,
    dateFirstEncodedByUser: 0,
  };

  currentSlide: number = 0;
  @ViewChild('carouselTrack', { read: ElementRef }) carouselTrack!: ElementRef;
  autoScrollInterval: any;

  constructor(private homeSvc: HomeService,private cdRef: ChangeDetectorRef, private hashSvc: HashService) {
    const userInfo = JSON.parse(this.hashSvc.getItem('user')) as Iuser;

    this.user = {
      id: userInfo.id,
      firstname: userInfo.name.split(',')[0],
      lastname: userInfo.name.split(',')[2],
      mi: userInfo.name.split(',')[3],
      name: userInfo.name,
      level: userInfo.level
    };
  }
  ngOnDestroy(): void {
    this.stopAutoScroll();
  }
  ngAfterViewInit(): void {
    this.startAutoScroll();
  }

  ngOnInit(): void {
    this.countEncodedVotersByBarangay();
    this.getEncoded();
  }

  getEncoded() {
    const data = this.user;

    this.homeSvc.getEncoded(data)
      .subscribe({
        next: (response: IServerResponse) => {
          this.homeData = response.data as any;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
        }
      });
  }

  countEncodedVotersByBarangay() {
    const userid = this.user.id;
    const token = this.hashSvc.getItem('auth_token') as string;

    const postData = {
      token: token,
      userid: userid
    }

    this.homeSvc.countEncodedVotersByBarangay(postData)
    .subscribe({
      next: (response: IServerResponse) => {
        this.brgyData = response.data;

        this.brgyData.forEach((brgy: any) => {
          this.encoded+=parseInt(brgy.encoded_by_user);
          this.total+=parseInt(brgy.target);

          this.cdRef.detectChanges();
        });
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      }
    });
  }

  // Update these methods in your component
  scrollLeft() {
    this.stopAutoScroll();
    if (this.carouselTrack) {
      const track = this.carouselTrack.nativeElement;
      track.style.scrollBehavior = 'smooth';
      track.scrollBy({ left: -284 });
      setTimeout(() => this.startAutoScroll(), 5000); // Restart after 5 seconds
    }
  }

  scrollRight() {
    this.stopAutoScroll();
    if (this.carouselTrack) {
      const track = this.carouselTrack.nativeElement;
      track.style.scrollBehavior = 'smooth';
      track.scrollBy({ left: 284 });
      setTimeout(() => this.startAutoScroll(), 5000); // Restart after 5 seconds
    }
  }

  // Modified auto-scroll logic
  private isScrolling = false;

  async startAutoScroll() {
    this.stopAutoScroll();
    const track = this.carouselTrack.nativeElement;
    
    const scrollStep = async () => {
      if (this.isScrolling) return;
      
      this.isScrolling = true;
      const startLeft = track.scrollLeft;
      const maxScroll = track.scrollWidth - track.offsetWidth;
      
      if (startLeft >= maxScroll - 1) {
        track.style.scrollBehavior = 'auto';
        track.scrollLeft = 0;
        await new Promise(resolve => setTimeout(resolve, 100));
      } else {
        track.style.scrollBehavior = 'smooth';
        track.scrollLeft += 100;
      }

      await new Promise(resolve => requestAnimationFrame(resolve));
      this.isScrolling = false;
      
      if (!this.autoScrollInterval) {
        this.autoScrollInterval = setTimeout(() => this.startAutoScroll(), 20);
      }
    };

    this.autoScrollInterval = setTimeout(scrollStep, 20);
  }

  stopAutoScroll() {
    this.isScrolling = false;
    if (this.autoScrollInterval) {
      clearTimeout(this.autoScrollInterval);
      this.autoScrollInterval = null;
    }
  }
}
