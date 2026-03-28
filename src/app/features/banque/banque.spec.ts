import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Banque } from './banque';

describe('Banque', () => {
  let component: Banque;
  let fixture: ComponentFixture<Banque>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Banque]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Banque);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
