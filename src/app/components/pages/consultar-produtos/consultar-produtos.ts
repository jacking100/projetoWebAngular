import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-consultar-produtos',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './consultar-produtos.html',
  styleUrl: './consultar-produtos.css'
})
export class ConsultarProdutos {

    //Atributo para armazenar a lista de produtos
    produtos = signal<any[]>([]);

    //Injeção de dependência para usar a classe HttpClient
    private http = inject(HttpClient);

    //Função executada ao abrir a página
    ngOnInit() {
      //consultando os produtos na API
      this.http.get('http://localhost:8081/api/v1/produtos')
        .subscribe((response) => { //capturando a resposta da API
          this.produtos.set(response as any[]); //guardando a lista de produtos no signal
        });
    }

    //Função para excluir o produto
    excluirProduto(id: string) {
      if(confirm('Deseja realmente excluir o produto?')) {
        //enviando a requisição para a API
        this.http.delete(`http://localhost:8081/api/v1/produtos/${id}`, { responseType: 'text' })
          .subscribe((response) => {
            alert(response); //exibindo a mensagem da API
            this.ngOnInit(); //atualizando a lista de produtos
          })
      }
    }

}
