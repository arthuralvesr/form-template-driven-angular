import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaMat } from './ficha-mat';

describe('FichaMat', () => {
  let component: FichaMat;
  let fixture: ComponentFixture<FichaMat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FichaMat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FichaMat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
