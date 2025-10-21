import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassworkTabComponent } from './classwork-tab.component';

describe('ClassworkTabComponent', () => {
  let component: ClassworkTabComponent;
  let fixture: ComponentFixture<ClassworkTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassworkTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClassworkTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
