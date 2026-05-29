import { TestBed } from '@angular/core/testing';

import { Spreadsheet } from './spreadsheet';

describe('Spreadsheet', () => {
  let service: Spreadsheet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Spreadsheet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
