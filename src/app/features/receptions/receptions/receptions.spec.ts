import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Receptions } from './receptions';

describe('Receptions', () => {
  let component: Receptions;
  let fixture: ComponentFixture<Receptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Receptions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Receptions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
