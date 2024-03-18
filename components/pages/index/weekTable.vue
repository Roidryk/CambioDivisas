<template>
  <div :style="{ height: tableHeight + 'px' }">
    <GeneralTable :transformedContent="transformedContent" :labels="formattedLabels" :setting="setting" :columns="columns" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, onMounted } from 'vue';
import moment from 'moment';

// Define las propiedades que se recibirán del componente padre index
const props = defineProps(['content', 'labels']);

// Función para cambiar el formato de las fechas
function changeDateFormat(dates: string[]): Date[] {
  return dates.map(dateStr => moment(dateStr, 'DD-MM-YYYY').toDate());
}

// Función para formatear la fecha en "dd-mm-yy"
function formatDate(date: Date): string {
  return moment(date).format('DD-MM-YY');
}

// Definir las columnas de la tabla
const formattedLabels = computed(() => changeDateFormat(props.labels));
const columns = computed(() => formattedLabels.value.map((label: Date | null, index: number) => ({
  label: index === 0 ? 'Nombre' : label ? formatDate(label) : '',
  field: index === 0 ? 'Name' : `Date ${index}`,
  width: "400px",
  sortable: true,
})));

// Función para transformar los datos en el formato requerido para la tabla
function transformData(content: any[]) {
  return content.map((item, index) => {
    let obj: any = {
      Name: item[0], // Asignar el nombre de la variable a la propiedad Name
    };

    for (let i = 1; i < item.length; i++) { // Empezar desde i = 1 para omitir el nombre de la variable
      obj["Date " + i] = item[i]; // Asignar los valores de las fechas
    }
    return obj;
  });
}

// Inicializar el objeto de configuración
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

// Calcular la altura de la tabla basada en el límite de elementos por página
const tableHeight = computed(() => {
  const rowHeight = 100;
  const limit = setting.value.limit;
  return limit * rowHeight;
});

// Calcular el contenido transformado de la tabla
const transformedContent = computed(() => transformData(props.content));

onMounted(() => {
  // Aquí se puede realizar cualquier inicialización adicional
});
</script>
<style>
/* Estilo para el encabezado de la tabla */
.custom-table th {
  font-size: 10px;
  text-align: left;
}
</style>

