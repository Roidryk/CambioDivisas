<template>
  <div>
    <h1 class="text-2xl font-bold">{{ pageTitle }}</h1>
    
    <div class="grid grid-cols-3">
      <panel tailwind-class="sm:col-span-3 md:col-span-2 lg:col-span-2 p-4">
        <weekTable :content="datosTabla" :labels="labels" />
      </panel>

      <panel tailwind-class="sm:col-span-3 md:col-span-1 lg:col-span-1 p-4">
        <DonutChart :chartLabels="['a', 'b', 'c']" :chartData="['10', '20', '60']" />
      </panel>

      <panel tailwind-class="sm:col-span-3 md:col-span-3 lg:col-span-3 p-4">
        <LineChart :chartDataList="jsonData.lineChartDataList" :chartLabels="jsonData.chartLabels" />
      </panel>
    </div>
  </div>
</template>

<!-- https://pinia.vuejs.org/core-concepts/state.html -->

<script>
import { ref, onMounted } from "vue";
import DonutChart from "~/components/charts/donut.vue";
import LineChart from "~/components/charts/lineChart.vue";
import jsonData from "../data.json";
import panel from "~/components/general/panel.vue";
import weekTable from "~/components/pages/index/weekTable.vue";

import { useTitleStore } from "@/store/index";

export default {
  components: {
    DonutChart,
    LineChart,
    panel,
    weekTable,
  },

  setup() {
    const pageTitle = ref("Dashboard");
    const titleStore = useTitleStore();

    onMounted(() => {
      titleStore.setPageTitle("Dashboard"); // Establece el título usando el store
    });

    return { pageTitle };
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
