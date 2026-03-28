import { TestBed } from '@angular/core/testing';

import { Deblocage } from './deblocage';

describe('Deblocage', () => {
  let service: Deblocage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Deblocage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
