import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastrar-produtos',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './cadastrar-produtos.html',
  styleUrl: './cadastrar-produtos.css'
})
export class CadastrarProdutos {

    //atributos
    categorias = signal<any[]>([]);

    //formulário para capturar os campos do HTML
    formulario = new FormGroup({
      nome : new FormControl(''), //campo
      preco : new FormControl(''), //campo
      quantidade : new FormControl(''), //campo
      categoriaId : new FormControl('') //campo
    });

    //injeção de dependência
    private http = inject(HttpClient);

    //função reservada do angular que é executada 
    //quando o componente é inicializado
    ngOnInit() {
      //fazendo uma requisição HTTP do tipo GET
      this.http.get('http://localhost:8081/api/v1/categorias')
        .subscribe( //capturando o retorno da API
          (response) => {
            //guardar os dados obtidos da API no atributo da classe
            this.categorias.set(response as any[]);
          }
        )
    }

    //função para realizar o cadastro do produto
    cadastrarProduto() {
      //fazendo uma requisição HTTP do tipo POST
      this.http.post('http://localhost:8081/api/v1/produtos', this.formulario.value, { responseType: 'text' })
        .subscribe(
          (response) => {
            alert(response); //exibindo a mensagem em uma pop-up
            this.formulario.reset(); //limpar o formulário
          }
        );
    }

}
