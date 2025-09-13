import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditImportedVoterComponent } from './edit-imported-voter.component';

describe('EditImportedVoterComponent', () => {
  let component: EditImportedVoterComponent;
  let fixture: ComponentFixture<EditImportedVoterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditImportedVoterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditImportedVoterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
