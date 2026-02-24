import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HallManagement } from './hall-management';

describe('HallManagement', () => {
  let component: HallManagement;
  let fixture: ComponentFixture<HallManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HallManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HallManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
