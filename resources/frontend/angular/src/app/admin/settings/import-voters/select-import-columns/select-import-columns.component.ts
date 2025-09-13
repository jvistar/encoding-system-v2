import { Component, Inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { ExcelImportService } from '../../../../shared/services/excel-import.service';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-select-import-columns',
  standalone: true,
  imports: [
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule
  ],
  templateUrl: './select-import-columns.component.html',
  styleUrl: './select-import-columns.component.scss',
})
export class SelectImportColumnsComponent {
  columns: string[] = [];
  data: any[] = [];

  databaseFields = [
    { label: 'First Name', key: 'firstname' },
    { label: 'Middle Name', key: 'middle' },
    { label: 'Last Name', key: 'lastname' },
    { label: 'Barangay', key: 'brgy' },
    { label: 'Birthday', key: 'dob' },
    { label: 'Precinct #', key: 'precinct' },
    { label: 'Address', key: 'address' },
  ];

  columnMapping: { [key: string]: string } = {};

  constructor(
    private excelImportService: ExcelImportService,
    private matDialogRef: MatDialogRef<SelectImportColumnsComponent>,
    @Inject(MAT_DIALOG_DATA) public file: File
  ) {
    this.onFileChange();
  }

  onFileChange(): void {
    if (this.file) {
      this.excelImportService
        .importFile(this.file)
        .then((rows: any[]) => {
          if (rows.length > 0) {
            this.columns = rows[0];
            this.data = rows.slice(1);
          }
        })
        .catch((error) => {
          console.error('Error importing file:', error);
        });
    }
  }

  onImport(): void {
    const importedData = this.data.map(row => {
      const selectedRow: { [key: string]: any } = {};
      for (const [dbFieldKey, selectedColumn] of Object.entries(this.columnMapping)) {
        const columnIndex = this.columns.indexOf(selectedColumn);
        if (columnIndex !== -1) {
          selectedRow[dbFieldKey] = row[columnIndex];
        }
      }
      
      return selectedRow;
    });

    const modifiedData = importedData.map(data => {
      return {
          ...data,
          dob: this.excelDateToJSDate(data['dob']) // Convert dob to YYYY-MM-DD format
      };
  });

    this.matDialogRef.close(modifiedData);
  }

excelDateToJSDate(serial: number) {
    const utc_days = Math.floor(serial - 25569);
    const date = new Date(utc_days * 86400000);

    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');

    const dateString = `${year}-${month}-${day}`;
    const isNaNDate = dateString === "NaN-NaN-NaN";

    return !isNaNDate ? dateString : null;
}


  onCancel(): void {
    this.matDialogRef.close(null);
  }
}
