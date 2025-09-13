import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportedVotersComponent } from './imported-voters.component';

describe('ImportedVotersComponent', () => {
  let component: ImportedVotersComponent;
  let fixture: ComponentFixture<ImportedVotersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportedVotersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ImportedVotersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
