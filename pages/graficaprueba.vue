<template>
    <div>
      <line-chart :chartDataList="lineChartDataList" :chartLabels="['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre']"/>
    </div>
  </template>
  
  <script>
  import LineChart from '/components/charts/lineChart.vue';
  
  export default {
    components: {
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
  };
  </script>
  