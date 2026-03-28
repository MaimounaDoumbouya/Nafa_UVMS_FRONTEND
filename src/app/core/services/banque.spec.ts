import { TestBed } from '@angular/core/testing';

import { Banque } from './banque';

describe('Banque', () => {
  let service: Banque;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Banque);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
