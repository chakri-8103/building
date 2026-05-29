import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuildingReport } from './building-report';

describe('BuildingReport', () => {
  let component: BuildingReport;
  let fixture: ComponentFixture<BuildingReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildingReport],
    }).compileComponents();

    fixture = TestBed.createComponent(BuildingReport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
