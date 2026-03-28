import { TestBed } from '@angular/core/testing';

import { DeblocageDetail } from './deblocage-detail';

describe('DeblocageDetail', () => {
  let service: DeblocageDetail;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeblocageDetail);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
