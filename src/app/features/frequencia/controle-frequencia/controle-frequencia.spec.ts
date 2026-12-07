import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControleFrequencia } from './controle-frequencia';

describe('ControleFrequencia', () => {
  let component: ControleFrequencia;
  let fixture: ComponentFixture<ControleFrequencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControleFrequencia],
    }).compileComponents();

    fixture = TestBed.createComponent(ControleFrequencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
