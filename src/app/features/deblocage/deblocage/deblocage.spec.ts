import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Deblocage } from './deblocage';

describe('Deblocage', () => {
  let component: Deblocage;
  let fixture: ComponentFixture<Deblocage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Deblocage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Deblocage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
