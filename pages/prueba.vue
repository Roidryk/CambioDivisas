<template>
  <div class="lg:grid lg:grid-cols-3 lg:gap-4">
    <div class="lg:col-start-1 lg:col-end-3 p-4 mb-4 lg:mb-0">
      TAbla de 7 dias
    </div>
    <div class="lg:col-start-3 lg:col-end-4 p-4 mb-4 lg:mb-0">
      <DonutChart :chartLabels="['a', 'b', 'c']" :chartData="['10', '20', '50']"/>
    </div>
    <div class="lg:col-span-3 p-4">
      <LineChart :chartDataList="lineChartDataList" :chartLabels="['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre']"/>
    </div>
  </div>
</template>

<script>
import DonutChart from '/components/charts/donut.vue';
import LineChart from '/components/charts/lineChart.vue';

export default {
  components: {
    DonutChart,
    LineChart,
  },
  data() {
      return {
        lineChartDataList: [
          { label: 'Primera Línea', data: [10, 20, 30, 40, 50] },
          { label: 'Segunda Línea', data: [50, 40, 30, 20, 10] },
          { label: 'Tercera Línea', data: [30, 10, 50, 20, 40] },
          { label: 'Cuarta Línea', data: [300, 26, 42, 100, 1] },
        ],
      };
    },
}

</script>



<style scoped>
div{
height: 500px;
color: black;
}

</style>