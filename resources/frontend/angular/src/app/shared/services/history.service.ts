import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, retry, throwError } from 'rxjs';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  constructor(private httpClient: HttpClient) { }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something went wrong. Please try again later.'));
  }

  getHistory(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/history`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getHistoryByUser(data: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${data.token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/history/${data.user.id}`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }
}
