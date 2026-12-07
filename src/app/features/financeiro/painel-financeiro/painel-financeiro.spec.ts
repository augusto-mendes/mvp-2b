import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PainelFinanceiro } from './painel-financeiro';

describe('PainelFinanceiro', () => {
  let component: PainelFinanceiro;
  let fixture: ComponentFixture<PainelFinanceiro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PainelFinanceiro],
    }).compileComponents();

    fixture = TestBed.createComponent(PainelFinanceiro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
