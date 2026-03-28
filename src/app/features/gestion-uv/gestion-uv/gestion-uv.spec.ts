import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionUv } from './gestion-uv';

describe('GestionUv', () => {
  let component: GestionUv;
  let fixture: ComponentFixture<GestionUv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionUv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionUv);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
