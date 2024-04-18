<template>
  <div class="flex max-h-96 justify-center">
    <canvas ref="donutChart"></canvas>
  </div>
</template>

<script>
import Chart from 'chart.js/auto';
import chartConfig  from '/chart.config.js';

export default {
  props: {
    chartLabels: {
      type: Array,
      required: true,
    },
    chartData: {
      type: Array,
      required: true,
    },
  },
  mounted() {
    this.renderDonutChart();
  },
  methods: {
    renderDonutChart() {
      const ctx = this.$refs.donutChart.getContext('2d');
      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: this.chartLabels,
          datasets: [
            {
              data: this.chartData,
              backgroundColor: chartConfig.chartsColors,
             
            },
          ],
          options: {
            responsive: false,
          }
        },
      });
    },
  },
};
</script>


