import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromptPasswordComponent } from './prompt-password.component';

describe('PromptPasswordComponent', () => {
  let component: PromptPasswordComponent;
  let fixture: ComponentFixture<PromptPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromptPasswordComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PromptPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
