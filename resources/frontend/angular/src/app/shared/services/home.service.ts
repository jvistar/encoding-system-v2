import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, retry, throwError } from 'rxjs';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(private httpClient: HttpClient) { }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something went wrong. Please try again later.'));
  }

  getEncoded(data: any) {
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/dashboard`, data).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  countEncodedVotersByBarangay(postData: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${postData.token}`);
        return this.httpClient
          .get<IServerResponse>(`${environment.api}/encoder/dashboard/count-encoded/${postData.userid}`, {headers}).pipe(
            retry(3),
            map((response: IServerResponse) => response),
            catchError(this.handleError)
          );
  }
}
