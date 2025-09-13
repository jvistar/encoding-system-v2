import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EncodedComponent } from './encoded.component';

describe('EncodedComponent', () => {
  let component: EncodedComponent;
  let fixture: ComponentFixture<EncodedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EncodedComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EncodedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
