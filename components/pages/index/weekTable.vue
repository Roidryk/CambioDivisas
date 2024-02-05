<template>
  <div :style="{ height: tableHeight + 'px' }">
      <GenericTable :content="content" :labels="labels" :setting="data.setting"/>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import GenericTable from "@/components/genericTable.vue";


const props = defineProps(['content', 'labels']);
const { content, labels } = props;
const VARIABLE_NAME = "variable_";

function transformData(content: any[]) {
  let result = [];

  for (let i = 0; i < content.length; i++) {
    let obj = {
      Name: "VARIABLE_NAME=" + (i + 1)
    };

    for (let j = 0; j < content[i].length; j++) {
      if (j === 0) {
        obj.Name = content[i][j];
      } else {
        obj["Date " + j] = content[i][j];
      }
    }

    result.push(obj);
  }

  return result;
}

let resultTransformed = transformData(content);
console.log(resultTransformed);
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
    checkbox: false,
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
