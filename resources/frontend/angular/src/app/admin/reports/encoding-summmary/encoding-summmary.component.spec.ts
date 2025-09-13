import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EncodingSummmaryComponent } from './encoding-summmary.component';

describe('EncodingSummmaryComponent', () => {
  let component: EncodingSummmaryComponent;
  let fixture: ComponentFixture<EncodingSummmaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EncodingSummmaryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EncodingSummmaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
