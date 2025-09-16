import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditSuerComponent } from './edit-suer.component';

describe('EditSuerComponent', () => {
  let component: EditSuerComponent;
  let fixture: ComponentFixture<EditSuerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditSuerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditSuerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
