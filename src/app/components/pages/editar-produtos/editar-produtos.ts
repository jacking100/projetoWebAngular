import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-editar-produtos',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './editar-produtos.html',
  styleUrl: './editar-produtos.css'
})
export class EditarProdutos {

  //Atributos
  categorias = signal<any[]>([]);
  id: string = '';

  //Injeções de dependência
  private http = inject(HttpClient); //Fazer chamadas HTTP para serviços de API
  private route = inject(ActivatedRoute); //Acessar informações que estão na rota ativa

  //Formulário para edição de produtos
  formulario = new FormGroup({
    nome: new FormControl(''), //campo
    preco: new FormControl(''), //campo
    quantidade: new FormControl(''), //campo
    categoriaId: new FormControl('') //campo
  });

  //Função executada quando o componente é inicializado
  ngOnInit() {

    //capturando o id do produto a ser editado
    this.id = this.route.snapshot.paramMap.get('id') as string;

    //executando a consulta do produto
    this.http.get('http://localhost:8081/api/v1/produtos/' + this.id)
      .subscribe((response: any) => {

        //preenchendo o formulário com os dados do produto
        this.formulario.setValue({
          nome: response.nome, //preenhcendo o nome do produto
          preco: response.preco, //preenhcendo o preço do produto
          quantidade: response.quantidade, //preenhcendo a quantidade do produto
          categoriaId: response.categoria.id //preenhcendo a categoria do produto
        });

      });

    //executando a consulta de categorias
    this.http.get('http://localhost:8081/api/v1/categorias')
      .subscribe((response) => {
        this.categorias.set(response as any[]);
      });
  }

  //Função para enviar o formulário para o backend
  editarProduto() {

    //fazendo uma requisição HTTP do tipo PUT
    this.http.put('http://localhost:8081/api/v1/produtos/' + this.id, this.formulario.value, 
      { responseType: 'text' })
      .subscribe(
        (response) => {
          alert(response); //exibindo a mensagem em uma pop-up
        }
      );
  }

}
