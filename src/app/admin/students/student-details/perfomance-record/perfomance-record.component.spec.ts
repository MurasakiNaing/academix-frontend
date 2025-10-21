import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfomanceRecordComponent } from './perfomance-record.component';

describe('PerfomanceRecordComponent', () => {
  let component: PerfomanceRecordComponent;
  let fixture: ComponentFixture<PerfomanceRecordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfomanceRecordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfomanceRecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
