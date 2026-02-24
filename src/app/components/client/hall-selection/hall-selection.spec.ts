import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HallSelection } from './hall-selection';

describe('HallSelection', () => {
  let component: HallSelection;
  let fixture: ComponentFixture<HallSelection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HallSelection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HallSelection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
