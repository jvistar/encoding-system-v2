import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingEditsComponent } from './pending-edits.component';

describe('PendingEditsComponent', () => {
  let component: PendingEditsComponent;
  let fixture: ComponentFixture<PendingEditsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingEditsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PendingEditsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
