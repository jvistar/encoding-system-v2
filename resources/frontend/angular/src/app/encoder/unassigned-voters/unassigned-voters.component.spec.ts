import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnassignedVotersComponent } from './unassigned-voters.component';

describe('UnassignedVotersComponent', () => {
  let component: UnassignedVotersComponent;
  let fixture: ComponentFixture<UnassignedVotersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnassignedVotersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UnassignedVotersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
