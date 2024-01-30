<template>
  <div class="custom-table-container" :style="{ height: tableHeight + 'px' }">
      <genericTable :content="content" :labels="labels" :setting="data.setting" class="custom-table"  />
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { TwDatatableClient, TwButton } from "vue3-tailwind";
import genericTable from "@/components/genericTable.vue";


const props = defineProps(['content', 'labels']);
const { content, labels } = props;
const VARIABLE_NAME = "variable_";

function transformData(content: string | any[]) {
  
  let result = [];

  for (let i = 0; i < content.length; i++) {

    let obj = {
      labels: "VARIABLE_NAME=" + (i + 1) 
    };

    for (let j = 0; j < content[i].length; j++) {

      obj["variable_" + (j + 1)] = content[i][j];
    }
    result.push(obj);
  }
  return result;
}

let resultTransformed = transformData(content);

const data = ref({
  column: [
    ...labels.map((label, index) => ({
      label,
      field: `variable_${index + 1}`,
      width: "400px",
      sortable: true,
    })),
  ],
  
  setting:{
  data: [],
  limit: 5,
  search: "",
  selected: [],
  sortBy: "status",
  sortType: "asc",
  setting: {
    checkbox: true,
    limitOption: [
      {
        label: "5",
        value: 5,
      },
      {
        label: "10",
        value: 10,
      },
      {
        label: "50",
        value: 50,
      },
      {
        label: "100",
        value: 100,
      },
      {
        label: "200",
        value: 200,
      },
    ],
   },
}
});

const datatableHook = (arg: any) => {
  arg();
};

onMounted(() => {
  data.value.data = resultTransformed;
});
const tableHeight = computed(() => {
  const rowHeight = 100; // Ajusta la altura de cada fila según tu diseño
  const limit = 5; // Obtén el límite de elementos por página
  return limit * rowHeight;
});

</script>
<style>
  /* Estilo para la tabla */
  .custom-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    color: gray;
  }

  /* Estilo para las celdas de la tabla */
  .custom-table td, .custom-table th {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: center;
  }
  

  /* Estilo para las filas impares */
  .custom-table tr:nth-child(odd) {
    background-color: #f2f2f2;
  }

  /* Estilo para el encabezado de la tabla */
  .custom-table th {
    background-color: #4CAF50;
    color: white;
  }
</style>
