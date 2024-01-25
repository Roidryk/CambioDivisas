<template>
  <GenericTable labels="" content=""/>
</template>

<script setup lang="ts">

import { ref, onMounted } from "vue";


const props = defineProps(['content', 'labels']);
const { content, labels } = props;


const data = ref({
  column: [
    ...labels.map((label, index) => ({
      label,
      field: `variable_${index + 1}`,
      width: "400px",
      sortable: true,
    })),
  ],
  //exchange, cryptoactivo,fechas(7dias)
  
  data: [],
  limit: 5,
  search: "",
  selected: [],
  sortBy: "status",
  sortType: "asc",
  setting: {
    checkbox: false,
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
});

const datatableHook = (arg: any) => {
  arg();
};

onMounted(() => {
  data.value.data = resultTransformed;
});

</script>
