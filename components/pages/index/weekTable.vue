<template>
  <div :style="{ height: tableHeight + 'px' }">
    <div class="datatable-container">
      <GeneralTable :transformedContent="transformedContent" :labels="labels" :setting="setting" :columns="columns" class="custom-table"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';


// Define las propiedades que se recibirán del componente padre index
const props = defineProps(['content', 'labels']);

const transformedContent = computed(() => {
  return transformData(props.content);
});

const setting = ref({
  limit: 5,
  search: '',
  selected: [],
  sortBy: 'status',
  sortType: 'asc',
  setting: {
    checkbox: false,
  },
});

// Calcula la altura de la tabla basada en el límite de elementos por página
const tableHeight = computed(() => {
  const rowHeight = 100;
  const limit = setting.value.limit;
  return limit * rowHeight;
});

 // Tareas para el 09/02 label, index ; formato fecha sin 20 ; show entries y busqueda ; autentico titulo = dashboard

const columns = computed(() => {
  return props.labels.map((label: any, index: number) => ({
    label,
    field: index === 0 ? 'Name' : `Date ${index}`, // Asigna 'Name' para la primera columna y 'Date i' para las siguientes
    width: "400px",
    sortable: true,
  }));
});

// Función para transformar los datos en el formato requerido para la tabla
function transformData(content: any[]) {
  return content.map((item, index) => {
    let obj: any = {
      Name: item[0], // Asigna el nombre de la variable a la propiedad Name
    };

    for (let i = 1; i < item.length; i++) { // Comienza desde i = 1 para omitir el nombre de la variable
      obj["Date " + i] = item[i]; // Asigna los valores de las fechas
    }

    return obj;
  });
}

onMounted(() => {
  // Aquí se realiza cualquier inicialización adicional
});
</script>
<style>
/* Estilo para el encabezado de la tabla */
.custom-table th {
  font-size: 10px;
  text-align: left;
}
</style>

