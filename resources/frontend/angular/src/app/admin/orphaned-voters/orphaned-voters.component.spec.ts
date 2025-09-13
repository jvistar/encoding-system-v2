import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrphanedVotersComponent } from './orphaned-voters.component';

describe('OrphanedVotersComponent', () => {
  let component: OrphanedVotersComponent;
  let fixture: ComponentFixture<OrphanedVotersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrphanedVotersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OrphanedVotersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
