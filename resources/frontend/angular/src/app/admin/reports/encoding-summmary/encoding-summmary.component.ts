import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ReportsService } from '../../../shared/services/reports.service';
import { SpinnerService } from '../../../shared/services/spinner.service';
import { HashService } from '../../../shared/services/hash.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-encoding-summmary',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    DecimalPipe,
    AsyncPipe,
    MatButtonModule
  ],
  templateUrl: './encoding-summmary.component.html',
  styleUrl: './encoding-summmary.component.scss'
})
export class EncodingSummmaryComponent implements OnInit, OnDestroy {
  allColumns: string[] = ['brgy', 'encoded', 'target', 'population', 'percent', 'progress'];
  displayedColumns: string[] = ['brgy', 'encoded', 'target', 'population', 'progress'];
  summary: MatTableDataSource<any> = new MatTableDataSource();

  marginTop = 0;

  @ViewChild('printArea', {static: false}) printArea!: ElementRef;

  constructor(private reportsSvc: ReportsService, 
    private hashSvc: HashService,
    public spinnerSvc: SpinnerService) {

  }
  ngOnDestroy(): void {
    this.spinnerSvc.hide();
  }
  ngOnInit(): void {
    this.getEncodingProgressReport();
  }

  getEncodingProgressReport() {
    const token = this.hashSvc.getItem('auth_token') as string;
    this.spinnerSvc.show();
    this.reportsSvc.getEncodingProgressReport(token)
      .subscribe({
        next: (response : any) => {
          this.summary = new MatTableDataSource(response.data);
          this.spinnerSvc.hide();
        },
        error: (error: HttpErrorResponse) => {
          console.log(error);
          this.spinnerSvc.hide();
        }
      });
  }

  onPrint() {
    const originalColumns = [...this.displayedColumns]; // Save current columns
    this.displayedColumns = ['brgy', 'encoded', 'target', 'population', 'percent'];

    setTimeout(() => {
      const printContents = this.printArea?.nativeElement.innerHTML;
      const marginHeight = this.marginTop || 0;

      const popupWin = window.open('', '_blank');
      if (popupWin) {
        popupWin.document.open();
        popupWin.document.write(`
          <html>
          <head>
            <title>Encoding Progress Report - Encoding System</title>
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

                /* #spacer {
                   height: var(--spacer-height, ${marginHeight}px) !important;
                } */
              }

                table {
                  font-family: "Roboto", serif;
                  font-size: 16px;
                }
                .cdk-column-encoded, .cdk-column-target, .cdk-column-population, .cdk-column-percent {
                  text-align: center;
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
            <script>
            /* function updateMargin() {
                const marginInput = document.getElementById('marginInput');
                const div = document.getElementById('spacer');
                const newHeight = marginInput.value + 'px';
                div.style.height = newHeight;
                document.documentElement.style.setProperty('--spacer-height', newHeight);
              } */
          </script>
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
                  ENCODING PROGRESS REPORT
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

      setTimeout(() => {
        this.displayedColumns = originalColumns;
      }, 1000); // Restore after a short delay
    }, 500);
  }
}
