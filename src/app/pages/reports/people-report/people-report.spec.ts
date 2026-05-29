import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeopleReport } from './people-report';

describe('PeopleReport', () => {
  let component: PeopleReport;
  let fixture: ComponentFixture<PeopleReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeopleReport],
    }).compileComponents();

    fixture = TestBed.createComponent(PeopleReport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
