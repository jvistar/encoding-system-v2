import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopSummmaryComponent } from './top-summmary.component';

describe('TopSummmaryComponent', () => {
  let component: TopSummmaryComponent;
  let fixture: ComponentFixture<TopSummmaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopSummmaryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TopSummmaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
