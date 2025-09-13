
import { Injectable } from '@angular/core';
import { TreeNode } from '../models/tree-node.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, map, retry, throwError } from 'rxjs';
import { IServerResponse } from '../models/iserver-response';
import { environment } from '../../../environments/environment.development';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Injectable({
  providedIn: 'root'
})
export class ExportTreeExcelService {

  constructor(private httpClient: HttpClient) {

  }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Unauthorized.'));
  }

  requirePassword(data: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${data.token}`);
    return this.httpClient
      .post<IServerResponse>(`${environment.api}/admin/voters/export/require-password`, data, {headers}).pipe(
        retry(3),
        map((response: IServerResponse) => response),
        catchError(this.handleError)
      );
  }

  exportTreeToExcel(tree: TreeNode[], filename: string = 'TreeData.xlsx'): void {
    /* const flatData: any[] = [];
    this.flattenTree(tree, flatData);

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(flatData);
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Tree Data');
    XLSX.writeFile(workbook, filename); */
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(tree);
    const workbook: XLSX.WorkBook = { Sheets: { 'Data': worksheet }, SheetNames: ['Data'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob: Blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(blob, filename);
  }

  private flattenTree(tree: TreeNode[], flatData: any[]): void {
    tree.forEach((node) => {
      flatData.push({
        Role: node.cat, // Removed the "Parent" field
        Name: node.name,
      });

      if (node.children) {
        this.flattenTree(node.children, flatData);
      }
    });
  }
}
