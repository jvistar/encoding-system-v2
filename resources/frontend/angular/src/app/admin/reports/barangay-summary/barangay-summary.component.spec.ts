import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BarangaySummaryComponent } from './barangay-summary.component';

describe('BarangaySummaryComponent', () => {
  let component: BarangaySummaryComponent;
  let fixture: ComponentFixture<BarangaySummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarangaySummaryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BarangaySummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
