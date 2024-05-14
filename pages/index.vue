<template>
  <title title="PRUEBA"> </title>
  <div class="grid grid-cols-3">
    
    <panel tailwind-class="col-span-3 xl:col-span-2 p-4" :titlePanel="titlePanel">
      <WeekTable :content="datosTabla" :labels="labels" />
    </panel>

    <panel tailwind-class="col-span-3 xl:col-span-1 p-4 w-auto" :titlePanel="titlePanel">
      <DonutChart
        :chartLabels="['a', 'b', 'c']"
        :chartData="['10', '20', '60']"
      />
    </panel>
    

    <panel tailwind-class="col-span-3 p-4" :titlePanel="titlePanel">
      <LineChart
        :chartDataList="jsonData.lineChartDataList"
        :chartLabels="jsonData.chartLabels"
      />
    </panel>
  </div>
  <div class="grid grid-cols-3">
    <panel tailwind-class="sm:col-span-3 md:col-span-3 lg:col-span-2 p-4">
      <barras 
        :barDatas="barDatas" 
        :barColors="barColors" 
        :chartLabels="jsonData.chartLabels"
      />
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

<!-- https://pinia.vuejs.org/core-concepts/state.html -->

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import DonutChart from "@/components/charts/donut.vue";
import LineChart from "@/components/charts/lineChart.vue";
import jsonData from "../data.json";
import panel from "@/components/general/panel.vue";
import title from "@/components/general/title.vue";
import barras from "@/components/charts/barChart.vue";
import WeekTable from '@/components/pages/index/weekTable.vue';

import { useTitleStore } from "@/store/index"; // Importa el store de Pinia

const titleStore = useTitleStore(); // Obtén la instancia del store

// Cambia el título
titleStore.setPageTitle("Index");

const jsonDataRef = ref(jsonData);
const labels = ref(["Nombre", "01-1-2023", "02-1-2023", "03-1-2023", "04-1-2023", "05-1-2023", "06-1-2023", "07-1-2023"]);
const datosTabla = ref([
    ["Bitcoin", 10, 0.41, 0.74, 1.23, 1.51, 1.21, 0.98 ],
    ["Ethereum", 7.31, 0.32, 1.45, 1.26, 1.21, 1.89, 2.5],
    ["Ripple", 1.5, 1.6,  1.64, 2.41, 2.65, 2.75, 2.91],
    ["Litecoin", 4, 12.3, 17.43, 32.86, 37.12, 31.5, 32.84],
    ["Cardano", 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1],
    ["Shiba INU", 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1]
]);
const barDatas = [
  ['Coinbase:Bitcoin', [15, 10, 30], [18, 20, 25]],
  ['Binance:Etherum', [20, 25, 35], [20, 25, 30]],
  ['Huobi:Cardano', [22, 27, 18], []] 
];
const barColors = [
  ['#0000FF', '#FFFF00','#00FF00'], 
  [ '#2271b3',' #ffa420'] 
];
const titlePanel = ref('Example title panel');
// setup() {
//   const pageTitle = ref("Dashboard");
//   // const titleStore = useTitleStore();

//   onMounted(() => {
//     titleStore.setPageTitle("Dashboard"); // Establece el título usando el store
//   });

//   return { pageTitle };
// },

</script>
