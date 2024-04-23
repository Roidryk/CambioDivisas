<template>
    <div class="w-full">
      <canvas ref="lineChart" style="width: 100%; height: 450px;" ></canvas>
    </div>
  </template>
  <script>
  import Chart from 'chart.js/auto';
  import chartConfig from '/chart.config.js';
  
  export default {
    props: {
      chartDataList: {
        type: Array,
        required: true,
      },
      chartLabels:{
          type: Array,
          required: true,
      }
    },
    mounted() {
      this.drawChart();
    },
    methods: {
      drawChart() {
        const ctx = this.$refs.lineChart.getContext('2d');
  
        const datasets = this.chartDataList.map((chartData, index) => ({
          label: chartData.label,
          borderColor: chartConfig.chartsColors[index % chartConfig.chartsColors.length],
          data: chartData.data, 
          fill: false,
          pointBackgroundColor: chartConfig.chartsColors[index % chartConfig.chartsColors.length],
          tension: 0.28,
          pointHoverRadius: 10,
        }));
  
        const chartData = {
          labels: this.chartLabels,
          datasets,
        };
  
        const options = {
          responsive: true,
          
          scales: {
            x: {
              type: 'category',
              position: 'bottom',
            },
            y: {
              type: 'linear',
              position: 'left',
            },
          },
        };
  
        new Chart(ctx, {
          type: 'line',
          data: chartData,
          options,
        });
      },
    },
  };
  </script>
  