import { TestBed } from '@angular/core/testing';

import { ExportTreeExcelService } from './export-tree-excel.service';

describe('ExportTreeExcelService', () => {
  let service: ExportTreeExcelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportTreeExcelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
