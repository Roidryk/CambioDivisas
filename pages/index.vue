
<template>
  <title title="PRUEBA" />
  <div class="grid grid-cols-3">
    <panel tailwind-class="sm:col-span-3 md:col-span-2 lg:col-span-2 p-4">
      <p class="text-xl font-bold">NUÑO NECESITO AYUDA</p>

      <!-- <Table :content="datosTabla" :labels="labels" /> -->
      <DataTable :content="datosTabla" :labels="labels" style="color: black;"/>
    </panel>

    <panel tailwind-class="sm:col-span-3 md:col-span-1 lg:col-span-1 p-4">
      <DonutChart
        :chartLabels="['a', 'b', 'c']"
        :chartData="['10', '20', '60']"
      />
    </panel>

    <panel tailwind-class="sm:col-span-3 md:col-span-3 lg:col-span-3 p-4">
      <LineChart
        :chartDataList="jsonData.lineChartDataList"
        :chartLabels="jsonData.chartLabels"
      />
    </panel>
  </div>
</template>

<script>
import DonutChart from "/components/charts/donut.vue";
import LineChart from "/components/charts/lineChart.vue";
import jsonData from "../data.json";
import panel from "/components/general/panel.vue";
import title from "/components/general/title.vue";
// import Table from "/pages/tablaprueba.vue";
import DataTable from "/pages/weekprueba.vue";

export default {
  components: {
    DonutChart,
    LineChart,
    panel,
    title,
    DataTable,
    // Table,
  },
  data() {
    return {
      jsonData: jsonData,
      // labels: ["01-1-2023", "01-2-2023", "03-1-2023", "04-1-2023", "05-1-2023", "06-1-2023", "07-1-2023"],
      //   datosTabla: [
      //     ["juanito", "1231", "22", "33", "12", "231"],
      //     ["3", "784", "11", "4332", "3", "1"],
      //     ["2", "784", "11", "4332", "3", "1"],
      //     ["a", "784", "11", "4332", "3", "1"],
      //     ["zxd", "784", "11", "hola que tal", "3", "1"],
      //     ],
    };
  },
};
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
