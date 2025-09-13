import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyEncoderAccountComponent } from './my-encoder-account.component';

describe('MyEncoderAccountComponent', () => {
  let component: MyEncoderAccountComponent;
  let fixture: ComponentFixture<MyEncoderAccountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyEncoderAccountComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MyEncoderAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
