import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-painel-financeiro',
  standalone: true,
  imports: [],
  templateUrl: './painel-financeiro.html',
  styleUrl: './painel-financeiro.css'
})
export class PainelFinanceiro {
  mensagem = '';

  constructor(private router: Router) {}

  voltar(): void {
    this.router.navigate(['/dashboard']);
  }

  registrarPagamento(aluno: string, parcela: string): void {
    this.mensagem =
      `Pagamento de ${aluno}, parcela ${parcela}, registrado como simulação.`;
  }
}