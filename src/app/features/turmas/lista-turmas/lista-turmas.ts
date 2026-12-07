import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista-turmas',
  standalone: true,
  imports: [],
  templateUrl: './lista-turmas.html',
  styleUrl: './lista-turmas.css'
})
export class ListaTurmas {
  constructor(private router: Router) {}

  voltar(): void {
    this.router.navigate(['/dashboard']);
  }
}