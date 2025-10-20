import { Routes } from '@angular/router';
import { Dashboard } from './components/pages/dashboard/dashboard';
import { CadastrarProdutos } from './components/pages/cadastrar-produtos/cadastrar-produtos';
import { ConsultarProdutos } from './components/pages/consultar-produtos/consultar-produtos';
import { EditarProdutos } from './components/pages/editar-produtos/editar-produtos';

export const routes: Routes = [
    {
        path: 'pages/dashboard', component: Dashboard
    },
    {
        path: 'pages/cadastrar-produtos', component: CadastrarProdutos
    },
    {
        path: 'pages/consultar-produtos', component: ConsultarProdutos
    },
    {
        path: 'pages/editar-produtos/:id', component: EditarProdutos
    },
    {
        path: '', pathMatch: 'full', redirectTo: '/pages/dashboard'
    }
];
