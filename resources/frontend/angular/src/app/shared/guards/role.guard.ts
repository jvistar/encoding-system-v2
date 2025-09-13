import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { HashService } from '../services/hash.service';
import { Location } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard {
  constructor(private router: Router, private hashSvc: HashService, private location: Location) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const userInfo = this.hashSvc.getItem('user') ? JSON.parse(this.hashSvc.getItem('user')) : undefined;
    if (userInfo) {
      const userRole = userInfo.level === 1 ? 'admin' : 'encoder';
      const allowedRoles = route.data['roles'] as Array<string>;

      if (allowedRoles.includes(userRole)) {
        return true;
      } else {
        this.router.navigate([`/${userRole}`]);
        return false;
      }
    }
    
    this.router.navigate(['/auth']);
    return false;
  }
}
