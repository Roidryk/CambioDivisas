<template>
    <div>
      <DataTable :content="datosTabla" :labels="labels" />
    </div>
  </template>
  
  <script >
  
  import DataTable from '@/components/Table.vue';
  
  export default {
      components: {
        DataTable,
      },
      data() {
        return {
          labels: ["01-1-2023", "01-2-2023", "03-1-2023", "04-1-2023", "05-1-2023", "06-1-2023", "07-1-2023"],
          datosTabla: [
          { labels: "Bitcoin", day_1: 10, day_2: 0.41, day_3: 0.74, day_4: 1.23, day_5: 1.51, day_6: 1.21, day_7: 0.98 },
          { labels: "Ethereum", day_1: 7.31, day_2: 0.32, day_3: 1.45, day_4: 1.26, day_5: 1.21, day_6: 1.89, day_7: 2.5 },
          { labels: "Ripple", day_1: 1.5, day_2: 1.6, day_3: 1.64, day_4: 2.41, day_5: 2.65, day_6: 2.75, day_7: 2.91 },
          { labels: "Litecoin", day_1: 4, day_2: 12.3, day_3: 17.43, day_4: 32.86, day_5: 37.12, day_6: 31.5, day_7: 32.84 },
          { labels: "Cardano", day_1: 0.5, day_2: 0.6, day_3: 0.7, day_4: 0.8, day_5: 0.9, day_6: 1.0, day_7: 1.1 },
            ],
        };
      },
    };
  </script>
  
  <style scoped>
  
  </style>