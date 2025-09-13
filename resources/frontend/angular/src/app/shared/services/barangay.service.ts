import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';
import { map, retry } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BarangayService {

  constructor(private httpClient: HttpClient) { }

  getAllBarangays() {
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/barangay/barangays`).pipe(
        retry(3),
        map((response: IServerResponse) => {
          return response;
        }),
      );
  }

  getBrgysListAssigned(token: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/setting/barangay`, {headers: headers}).pipe(
        retry(3),
        map((response: IServerResponse) => {
          return response;
        }),
      );
  }

  storeAssignedToBrgy(postData: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${postData.token}`)
    return this.httpClient
      .post<HttpResponse<any>>(`${environment.api}/admin/setting/barangay/store`, postData.payLoad, {headers: headers}).pipe(
        map((response: HttpResponse<any>) => {
          return response;
        }),
      );
  }

  getListBrgyPerUser(postData: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${postData.token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/encoder/barangay/user/${postData.userid}`, {headers: headers}).pipe(
        retry(3),
        map((response: IServerResponse) => {
          return response;
        }),
      );
  }

  newBarangay(postData: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${postData.token}`)
    return this.httpClient
      .post<HttpResponse<any>>(`${environment.api}/admin/setting/barangay/new`, postData.payLoad, {headers: headers}).pipe(
        map((response: HttpResponse<any>) => {
          return response;
        }),
      );
  }
}
