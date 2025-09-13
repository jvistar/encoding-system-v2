import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MatPaginatorModule } from '@angular/material/paginator';
import { Iuser } from './shared/models/iuser';
import { HashService } from './shared/services/hash.service';
import { SpinnerComponent } from './shared/spinner/spinner.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatPaginatorModule, RouterModule, SpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor(private hashSvc: HashService, private router: Router) {
    /* const userInfo = this.hashSvc.getItem('user') ? JSON.parse(this.hashSvc.getItem('user')) as Iuser : undefined;

    if (userInfo) {
      if (userInfo.level == 1) {
        this.router.navigate(['/admin']);
      } else if (userInfo.level == 2) {
        this.router.navigate(['/encoder']);
      }
    } */
  }
}
