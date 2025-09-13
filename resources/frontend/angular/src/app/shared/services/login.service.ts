import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, retry, throwError } from 'rxjs';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private httpClient: HttpClient) { }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something went wrong. Please try again later.'));
  }

  private loginError(error: HttpErrorResponse) {
    let errorMessage = 'Unknown error occurred';
    if (error.status === 401) {
      errorMessage = "401";
    } else if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Server returned code: ${error.status}, error message is: ${error.message}`;
    }
    return throwError(errorMessage);
  }

  login(data: any) {
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/login`, data).pipe(
        map((response: IServerResponse) => response),
        catchError(this.loginError)
      );
  }

  logout(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });

    return this.httpClient
      .post<IServerResponse>(`${environment.api}/system-users/logout`, postData, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }
}
