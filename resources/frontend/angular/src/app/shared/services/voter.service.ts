import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';
import { catchError, map, retry, throwError } from 'rxjs';
import { Ivoter } from '../models/ivoter';

@Injectable({
  providedIn: 'root'
})
export class VoterService {

  constructor(private httpClient: HttpClient) { }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something went wrong. Please try again later.'));
  }

  encodeVoter(data: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${data.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/voter/voters`, JSON.stringify(data.payLoad), {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  storeImportedVoters(data: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${data.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/admin/store/imported/voters`, JSON.stringify(data), {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  assignImportedVoters(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/voters/assign`, postData.payLoad, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getAllVoters(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/voter/voters`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getVotersByBrgy(postData: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${postData.token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/voter/voters/${postData.userid}`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getAllUnassignedVoters(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/voters/unassigned`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getUnassignedVoters(token: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/encoder/unassigned/voters`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getImportedVoters(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/encoder/imported/voters`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getTopCoordinators(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/voter/category/top`, {headers} ).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getCoordinators(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/voter/category/coordinator`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getLeaders(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/voter/category/leader`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getTopDirects(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/voter/category/top-directs`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getCoorDirects(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/voter/category/coor-directs`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getMultipleEntries(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/encoder/voters/duplicate`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  resolveMultipleEntry(data: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${data.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/voters/duplicate/resolve`, JSON.stringify(data), {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  requestEdit(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/voters/request-edit`, postData.payLoad, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  requestDelete(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/voters/request-delete`, postData.payLoad, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  processDeleteRequest(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/admin/voters/process-delete-request`, postData.payLoad, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getPendingEditList(token: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/voters/pending-edit/list`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getPendingDeleteList(token: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/voters/pending-delete/list`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getOriginalDataById(data: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${data.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/voters/orginal-data/${data.voterId}`, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  updateVoterData(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/voters/update`, postData.payLoad, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  updateRequest(payload: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${payload.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/admin/voters/update-request`, payload.data, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  deleteImportedVoter(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/imported/voters/delete`, postData.payLoad ,{headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  setAlreadyEncoded(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/imported/voters/mark-encoded`, postData.payLoad ,{headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  updateImportedVoterData(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/imported/voters/update`, postData.payLoad ,{headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  searchComelecRecord(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/encoder/imported/voters/search?query=${postData.query}&brgy=${postData.brgy}&guardian=${postData.guardian}`,{headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  deleteVoters(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/encoder/voters/delete`, postData.payLoad ,{headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getVoterById(postData: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${postData.token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/encoder/voters/id/${postData.id}`, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  getVotersWithMissingHeads(token: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.httpClient
      .get<IServerResponse>(`${environment.api}/admin/voters/missing-heads/list`, {headers}).pipe(
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }
}
