import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FinanceiroDashboard } from './financeiro-dashboard';

describe('FinanceiroDashboard', () => {
  let component: FinanceiroDashboard;
  let fixture: ComponentFixture<FinanceiroDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinanceiroDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(FinanceiroDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
