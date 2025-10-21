import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExamClassListComponent } from './exam-class-list.component';

describe('ExamClassListComponent', () => {
  let component: ExamClassListComponent;
  let fixture: ComponentFixture<ExamClassListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamClassListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExamClassListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
