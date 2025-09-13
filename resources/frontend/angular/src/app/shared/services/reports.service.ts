import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';
import { catchError, map, retry, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  constructor(private httpClient: HttpClient) { }

  private handleError(error: any) {
      console.error('An error occurred:', error);
      return throwError(() => new Error('Something went wrong. Please try again later.'));
    }
    
  getEncodingProgressReport(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/reports/encoding-summary`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getTopSummary(postData: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${postData.token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/reports/top-summary/${postData.brgyId}`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getBarangaySummary(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/reports/barangay-summary`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }
}
