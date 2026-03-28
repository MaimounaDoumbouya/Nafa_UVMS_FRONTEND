import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unlocks } from './unlocks';

describe('Unlocks', () => {
  let component: Unlocks;
  let fixture: ComponentFixture<Unlocks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unlocks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Unlocks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
