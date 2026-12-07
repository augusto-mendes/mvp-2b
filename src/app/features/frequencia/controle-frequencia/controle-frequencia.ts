import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-controle-frequencia',
  standalone: true,
  imports: [],
  templateUrl: './controle-frequencia.html',
  styleUrl: './controle-frequencia.css'
})
export class ControleFrequencia {
  mensagem = '';

  constructor(private router: Router) {}

  voltar(): void {
    this.router.navigate(['/dashboard']);
  }

  registrar(aluno: string, presente: boolean): void {
    const status = presente ? 'presente' : 'ausente';
    this.mensagem = `${aluno} registrado como ${status}.`;
  }
}