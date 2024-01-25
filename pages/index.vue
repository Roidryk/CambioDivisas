<template>
  <title title="PRUEBA"/>
  <div class="grid grid-cols-3">
    <panel tailwind-class="sm:col-span-3 md:col-span-2 lg:col-span-2 p-4">
      <p class="text-xl font-bold">TABLA 7 DIAS</p>
    </panel>

    <panel tailwind-class="sm:col-span-3 md:col-span-1 lg:col-span-1 p-4">
      <DonutChart :chartLabels="['a', 'b', 'c']" :chartData="['10', '20', '50']"/>
    </panel>
    
    <panel tailwind-class="sm:col-span-3 md:col-span-3 lg:col-span-3 p-4">
      <LineChart :chartDataList="jsonData.lineChartDataList" :chartLabels="jsonData.chartLabels"/>
    </panel>
  </div>
</template>

<script>
import DonutChart from '/components/charts/donut.vue';
import LineChart from '/components/charts/lineChart.vue';
import jsonData from '../data.json';
import panel from "/components/general/panel.vue";
import title from "/components/general/title.vue";
import weekTable from '~/components/pages/index/weekTable.vue';

export default {
  components: {
    DonutChart,
    LineChart,
    panel,
    title,
  },
  data() {
    return {
      jsonData: jsonData,
    };
  },
}
</script>

<!-- data: json=[
{
  date=1/1/2023,
  btc={
    quantity=1.2
    valueEUR300,

  },
  ETH={
    quantity=1.2
    valueEUR231,

  },
}  -->

