import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditBrgyComponent } from './edit-brgy.component';

describe('EditBrgyComponent', () => {
  let component: EditBrgyComponent;
  let fixture: ComponentFixture<EditBrgyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditBrgyComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditBrgyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
