import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnlockDetail } from './unlock-detail';

describe('UnlockDetail', () => {
  let component: UnlockDetail;
  let fixture: ComponentFixture<UnlockDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnlockDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnlockDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
