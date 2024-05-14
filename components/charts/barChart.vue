<template>
    <div>
      <canvas ref="barChart" style="width: 100%; height: 500px;"></canvas>
    </div>
  </template>
  
  <script>
  import Chart from 'chart.js/auto';
  
  export default {
    props: {
      barDatas: {
        type: Array,
        required: true,
      },
      barColors: {
        type: Array,
        required: true,
      },
      chartLabels: { 
        type: Array,
        required: true,
      },
      barOptions: {
        type: Object,
        default: () => ({}),
      },
    },
    mounted() {
      this.renderBarChart();
    },
    
    
  methods: {
    renderBarChart() {
      const ctx = this.$refs.barChart.getContext('2d');
  
      const datasets = [];
  
      for (let i = 0; i < this.barDatas.length; i++) {
        const [coin, barData, barData2] = this.barDatas[i];
  
        const dataset1 = {
          label: coin,
          data: barData,
          backgroundColor: this.barColors[0][i],
          stack: 'Stack 0',
          };
  
        const dataset2 = {
          label: coin,
          data: barData2,
          backgroundColor: this.barColors[1][i],
          stack: 'Stack 1',
        };
        datasets.push(dataset1, dataset2);
      }
  
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: this.chartLabels,
          datasets,
        },
        options: {
          responsive: true,
          scales: {
            x: {
              type: 'category',
              stacked: true,
              position: 'bottom',
            },
            y: {
              type: 'linear',
              stacked: true,
              position: 'left',
            },
          },
          barThickness: 60,
          ...this.barOptions,
        },
      });
    },
    },
  };
  </script>