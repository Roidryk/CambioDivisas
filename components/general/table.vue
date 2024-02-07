<template>
  <div>
    <TwDatatableClient
      class="!dark:text-gray-200"
      v-model:search="setting.search"
      v-model:limit="setting.limit"
      v-model:selected="setting.selected"
      v-model:sort-by="setting.sortBy"
      v-model:sort-type="setting.sortType"
      :column="columns"
      :data="transformedContent"
      :setting="setting.setting"
      @datatable:column-hook="datatableHook"
    />
  </div>
</template>

<script setup lang="ts">
import { TwDatatableClient } from "vue3-tailwind";
import { defineProps, computed } from "vue";

const props = defineProps(['transformedContent', 'labels', 'setting']);
const { transformedContent, setting } = props;

// Define las columnas utilizando props

const columns = computed(() => {
  return props.labels.map((label, index) => ({
    label,
    field: index === 0 ? 'Name' : `Date ${index}`, // Asigna 'Name' para la primera columna y 'Date i' para las siguientes
    width: "400px",
    sortable: true,
  }));
});

console.log(transformedContent); // Muestra por consola los datos estructurados

const datatableHook = (arg: any) => {
  arg();
};

</script>
