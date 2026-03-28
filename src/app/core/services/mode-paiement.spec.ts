import { TestBed } from '@angular/core/testing';

import { ModePaiement } from './mode-paiement';

describe('ModePaiement', () => {
  let service: ModePaiement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModePaiement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
