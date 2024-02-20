
<template>
  <title title="PRUEBA" />
  <div class="grid grid-cols-3">
    <panel tailwind-class="sm:col-span-3 md:col-span-2 lg:col-span-2 p-4">
        <weekTable :content="datosTabla" :labels="labels"/>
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
import weekTable from "/components/pages/index/weekTable.vue";

export default {
  components: {
    DonutChart,
    LineChart,
    panel,
    title,
    weekTable,
  },
  data() {
    return {
      jsonData: jsonData,

      labels: [
        "Nombre",
        "01-1-2023",
        "01-2-2023",
        "03-1-2023",
        "04-1-2023",
        "05-1-2023",
        "06-1-2023",
        "07-1-2023",
        "08-1-2023",
      ],
      datosTabla: [
        ["Bitcoin", 10, 0.41, 0.74, 1.23, 1.51, 1.21, 0.98, 1.41],
        ["Ethereum", 7.31, 0.32, 1.45, 1.26, 1.21, 1.89, 2.5, 2.32],
        ["Ripple", 1.5, 1.6, 1.64, 2.41, 2.65, 2.75, 2.91, 3.12],
        ["Litecoin", 4, 12.3, 17.43, 32.86, 37.12, 31.5, 32.84, 34.74],
        ["Cardano", 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2],
        ["Shiba INU", 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.3],
        ["Bitcoin", 10, 0.41, 0.74, 1.23, 1.51, 1.21, 0.98, 1.41],
        ["Ethereum", 7.31, 0.32, 1.45, 1.26, 1.21, 1.89, 2.5, 2.32],
        ["Ripple", 1.5, 1.6, 1.64, 2.41, 2.65, 2.75, 2.91, 3.12],
        ["Litecoin", 4, 12.3, 17.43, 32.86, 37.12, 31.5, 32.84, 34.74],
        ["Cardano", 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2],
        ["Shiba INU", 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.3],
      ],
    };
  },
};
</script>


<!-- import { defineStore } from 'pinia';

// Define el store
export const useTitleStore = defineStore({
  id: 'title',
  state: () => ({
    titulo: 'Título inicial',
  }),
  // Define las acciones
  actions: {
    obtenerTitulo() {
      return this.titulo;
    },
    cambiarTitulo(nuevoTitulo) {
      this.titulo = nuevoTitulo;
    },
  },
});
<template>
  <div>
    <h1>{{ titulo }}</h1>
    <input type="text" v-model="nuevoTitulo">
    <button @click="cambiarTitulo">Cambiar Título</button>
  </div>
</template>

<script>
import { useTitleStore } from './store';

export default {
  setup() {
    const titleStore = useTitleStore();
    let nuevoTitulo = '';

    const titulo = titleStore.obtenerTitulo;
    const cambiarTitulo = () => {
      if (nuevoTitulo.trim() !== '') {
        titleStore.cambiarTitulo(nuevoTitulo);
        nuevoTit
Nuño Valencia
10:48
const titulo = titleStore.obtenerTitulo;
titulo: 'Título inicial', <--- define aqui


 -->
