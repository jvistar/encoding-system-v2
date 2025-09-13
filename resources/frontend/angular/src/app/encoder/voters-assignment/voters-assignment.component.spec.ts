import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VotersAssignmentComponent } from './voters-assignment.component';

describe('VotersAssignmentComponent', () => {
  let component: VotersAssignmentComponent;
  let fixture: ComponentFixture<VotersAssignmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VotersAssignmentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VotersAssignmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
