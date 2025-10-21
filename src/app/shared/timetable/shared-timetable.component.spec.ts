import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTimetableComponent } from './shared-timetable.component';

describe('TimetableComponent', () => {
  let component: SharedTimetableComponent;
  let fixture: ComponentFixture<SharedTimetableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedTimetableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedTimetableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
