import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  nomeUsuario = 'Marina Oliveira';

  constructor(private router: Router) {}

  sair(): void {
    this.router.navigate(['/login']);
  }

  abrirTela(tela: string): void {
    if (tela === 'Alunos') {
      this.router.navigate(['/matriculas/nova']);
    return;
  }

    if (tela === 'Financeiro') {
      this.router.navigate(['/financeiro']);
    return;
  }

    if (tela === 'Frequência') {
  this.router.navigate(['/frequencia']);
    return;
  }

    if (tela === 'Turmas') {
  this.router.navigate(['/turmas']);
  return;
  }
  
  alert(`A área de ${tela} será implementada em seguida.`);
  }
}