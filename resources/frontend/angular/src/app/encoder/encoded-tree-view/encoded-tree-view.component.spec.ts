import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EncodedTreeViewComponent } from './encoded-tree-view.component';

describe('EncodedTreeViewComponent', () => {
  let component: EncodedTreeViewComponent;
  let fixture: ComponentFixture<EncodedTreeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EncodedTreeViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EncodedTreeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
