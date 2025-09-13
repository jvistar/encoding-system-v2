import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewBrgyComponent } from './new-brgy.component';

describe('NewBrgyComponent', () => {
  let component: NewBrgyComponent;
  let fixture: ComponentFixture<NewBrgyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewBrgyComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewBrgyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
