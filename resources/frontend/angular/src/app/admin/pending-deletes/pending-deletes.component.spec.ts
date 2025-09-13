import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingDeletesComponent } from './pending-deletes.component';

describe('PendingDeletesComponent', () => {
  let component: PendingDeletesComponent;
  let fixture: ComponentFixture<PendingDeletesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingDeletesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PendingDeletesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
