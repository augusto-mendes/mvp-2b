import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  senha = '';
  mensagemErro = '';

  constructor(private router: Router) {}

  entrar(): void {
    this.mensagemErro = '';

    if (!this.email || !this.senha) {
      this.mensagemErro = 'Preencha o e-mail e a senha.';
      return;
    }

    if (this.email === 'admin@2bidiomas.com' && this.senha === '123456') {
      this.router.navigate(['/dashboard']);
    } else {
      this.mensagemErro = 'E-mail ou senha inválidos.';
    }
  }
}