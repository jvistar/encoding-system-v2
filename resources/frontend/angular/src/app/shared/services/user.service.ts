import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, retry, throwError } from 'rxjs';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpClient: HttpClient) { }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something went wrong. Please try again later.'));
  }

  getUsers(token: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/users`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  saveNewUser(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });

    return this.httpClient
      .post<IServerResponse>(`${environment.api}/admin/users`, postData, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  updateUser(postData: any) {
    const data = postData.data;
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });

    return this.httpClient
      .patch<IServerResponse>(`${environment.api}/admin/users/${data.id}`, postData, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  resetUserPassword(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });

    return this.httpClient
      .patch<IServerResponse>(`${environment.api}/admin/user/${postData.id}`, postData, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  updateMyEncoderAccount(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });

    return this.httpClient
      .patch<IServerResponse>(`${environment.api}/admin/user/my-encoder-account/${postData.data.id}`, postData, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }
}
