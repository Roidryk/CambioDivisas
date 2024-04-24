<template>
  <div class="w-full h-full flex justify-center md:items-center">
    <canvas ref="donutChart" class="w-full h-auto p-4 xl:p-2 2xl:p-5" style="max-width: 600px; max-height: 600px;"></canvas>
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


