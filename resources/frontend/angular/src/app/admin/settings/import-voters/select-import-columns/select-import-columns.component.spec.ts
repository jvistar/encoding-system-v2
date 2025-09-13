import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectImportColumnsComponent } from './select-import-columns.component';

describe('SelectImportColumnsComponent', () => {
  let component: SelectImportColumnsComponent;
  let fixture: ComponentFixture<SelectImportColumnsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectImportColumnsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SelectImportColumnsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
