import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-matricula-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './matricula-form.html',
  styleUrl: './matricula-form.css'
})
export class MatriculaForm {
  aluno = 'Lucas Almeida';
  responsavel = 'Renata Almeida';
  telefone = '(17) 98888-1111';
  turma = 'Inglês Básico — terça-feira, 18h';
  inicio = '2026-03-10';
  situacao = 'Ativa';
  valor = 300;
  vencimento = '2026-04-10';
  parcela = '001';
  mensagem = '';

  constructor(private router: Router) {}

  salvar(): void {
    this.mensagem = 'Aluno e matrícula cadastrados com sucesso.';
  }

  voltar(): void {
    this.router.navigate(['/dashboard']);
  }
}