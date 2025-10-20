import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Chart, ChartModule } from 'angular-highcharts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ChartModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {

  // Atributos
  graficoDonut = signal<Chart>(new Chart());
  graficoColunas = signal<Chart>(new Chart());

  // Injeção de dependência
  private http = inject(HttpClient);

  // Função executada ao abrir a página
  ngOnInit() {

    // ✅ Gráfico de colunas (quantidade por categoria)
    this.http.get<any[]>('http://localhost:8081/api/v1/dashboard/categoria-quantidade')
      .subscribe((data) => {
        const categorias = data.map(item => item.nomeCategoria);
        const valores = data.map(item => item.totalQuantidade);

        this.graficoColunas.set(
          new Chart({
            chart: { type: 'column' },
            title: { text: 'Quantidade de Produtos por Categoria' },
            xAxis: {
              categories: categorias,
              title: { text: 'Categorias' }
            },
            yAxis: {
              min: 0,
              title: { text: 'Quantidade' }
            },
            series: [{
              name: 'Produtos',
              type: 'column',
              data: valores
            }]
          })
        );
      });

    // ✅ Gráfico de pizza (média de preço por categoria)
    this.http.get<any[]>('http://localhost:8081/api/v1/dashboard/categoria-mediapreco')
      .subscribe((data) => {
        const seriesData = data.map(item => ({
          name: item.nomeCategoria,
          y: item.mediaPreco
        }));

        this.graficoDonut.set(
          new Chart({
            chart: { type: 'pie' },
            title: { text: 'Média de Preço por Categoria' },
            plotOptions: {
              pie: {
                innerSize: '60%',
                dataLabels: {
                  enabled: true,
                  format: '{point.name}: R${point.y:.2f}'
                }
              }
            },
            series: [{
              name: 'Preço médio',
              type: 'pie',
              data: seriesData
            }]
          })
        );
      });
  }
}
