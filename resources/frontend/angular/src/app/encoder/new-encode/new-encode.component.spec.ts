import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewEncodeComponent } from './new-encode.component';

describe('NewEncodeComponent', () => {
  let component: NewEncodeComponent;
  let fixture: ComponentFixture<NewEncodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewEncodeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewEncodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
