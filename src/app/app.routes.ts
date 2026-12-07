import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { MatriculaForm } from './features/matriculas/matricula-form/matricula-form';
import { PainelFinanceiro } from './features/financeiro/painel-financeiro/painel-financeiro';
import { ControleFrequencia } from './features/frequencia/controle-frequencia/controle-frequencia';
import { ListaTurmas } from './features/turmas/lista-turmas/lista-turmas';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'matriculas/nova', component: MatriculaForm },
  { path: 'financeiro', component: PainelFinanceiro },
  { path: 'frequencia', component: ControleFrequencia },
  { path: 'turmas', component: ListaTurmas },
  { path: '**', redirectTo: 'login' },
];