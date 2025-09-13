import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmAlreadyEncodedComponent } from './confirm-already-encoded.component';

describe('ConfirmAlreadyEncodedComponent', () => {
  let component: ConfirmAlreadyEncodedComponent;
  let fixture: ComponentFixture<ConfirmAlreadyEncodedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmAlreadyEncodedComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ConfirmAlreadyEncodedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
