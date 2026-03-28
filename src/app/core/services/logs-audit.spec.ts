import { TestBed } from '@angular/core/testing';

import { LogsAudit } from './logs-audit';

describe('LogsAudit', () => {
  let service: LogsAudit;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LogsAudit);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
