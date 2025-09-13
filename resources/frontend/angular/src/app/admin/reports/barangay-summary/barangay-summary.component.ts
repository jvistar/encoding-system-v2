import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SpinnerService } from '../../../shared/services/spinner.service';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { HashService } from '../../../shared/services/hash.service';
import { ReportsService } from '../../../shared/services/reports.service';

@Component({
  selector: 'app-barangay-summary',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatTableModule,
    AsyncPipe,
    DecimalPipe
  ],
  templateUrl: './barangay-summary.component.html',
  styleUrl: './barangay-summary.component.scss'
})
export class BarangaySummaryComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = ['brgy', 'top', 'coor', 'leader', 'member', 'total', 'target'];
  summary: MatTableDataSource<any> = new MatTableDataSource();
  
  @ViewChild('printArea', {static: false}) printArea!: ElementRef;
  constructor(
    public spinnerSvc: SpinnerService,
    private hashSvc: HashService,
    private reportsSvc: ReportsService
  ) {}

  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }

  ngOnInit(): void {
    this.getBarangaySummary();
  }

  getBarangaySummary() {
    this.spinnerSvc.show();
    const token = this.hashSvc.getItem('auth_token') as string;
    this.reportsSvc.getBarangaySummary(token)
      .subscribe({
        next: (response: any) => {
          this.summary = new MatTableDataSource(response.data);
        },
        error: (error: any) => {
          this.spinnerSvc.hide();
        },
        complete: () => {
          this.spinnerSvc.hide();
        }
      });
  }

  onPrint() {
    setTimeout(() => {
      const printContents = this.printArea?.nativeElement.innerHTML;

      const popupWin = window.open('', '_blank');
      if (popupWin) {
        popupWin.document.open();
        popupWin.document.write(`
          <html>
          <head>
            <title>Barangay Summary - Encoding System</title>
            <style>

              @media print {
                #input-container {
                  display: none !important;
                }

                table {
                  width: 100%;
                }

                .btn-area {
                  display: none;
                }

                table.letter-head {
                border: none !important;
                }
              }

                table {
                  font-family: "Roboto", serif;
                  font-size: 16px;
                }

                .table-letter-head {
                    font-size: 28px;
                    color: #004718;
                    text-align: center;
                    font-weight: 600;
                    word-spacing: 4px;
                    letter-spacing: 2px;
                    font-family: "Times New Roman", serif;
                    text-transform: uppercase;
                }

                .brgy-name {
                  color: #000;
                  font-size: 32px;
                  font-weight: 700;
                }

                .title {
                  color: #000;
                  font-size: 22px;
                }

                .cdk-column-top, .cdk-column-coor, .cdk-column-leader, .cdk-column-member, .cdk-column-total, .cdk-column-target {
                  width: 124px;
                  text-align: right;
                }

              /*Add any additional print styles here */
              table { width: 100%; border-collapse: collapse; }
              table th, table td { border: 1px solid black; padding: 8px; text-align: left; }

              table.letter-head {
                border: none !important;
                outline: none !important; /* Ensures no outline appears */
                border: 0px !important; /* Ensures no border appears */

                background-clip: padding-box; /* Prevents background from affecting the border */
              }
            </style>
          </head>
          <body onload="window.print(); window.close();">
            <table width="100%" style="border: none !important;">
              <tr class="btn-area" style="margin-bottom: 5px;">
                <td style="text-align: center;">
                  <button onclick="window.print();">PRINT</button>
                </td>
              </tr>
              <tr style="margin-bottom: 5px;">
              <td><img src="../../assets/logos/apt_logo.gif" style="width: 82px;align-items: center;
                    justify-content: center;"></td>
                <td class="table-letter-head">
                  ALYANSA SANG PUMULUYONG<br>TALISAYNON(APT)
                </td>
              </tr>
              <tr style="margin-bottom: 5px;">
              <td></td>
                <td class="table-letter-head title">
                  BARANGAY SUMMARY
                </td>
              </tr>
            </table>
            ${printContents}
          </body>
          </html>
        `);
      } else {
        console.error('Popup window failed to open.');
      }
    }, 500);
  }
}
