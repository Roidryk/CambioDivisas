<template>
  <div :style="{ height: tableHeight + 'px' }">
    <GeneralTable :transformedContent="transformedContent" :labels="formattedLabels" :setting="setting" :columns="columns" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, onMounted } from 'vue';

// Define las propiedades que se recibirán del componente padre index
const props = defineProps(['content', 'labels']);

// Define la función para cambiar el formato de las fechas
function changeDateFormat(dates: string[]): Date[] {
  const formattedDates: Date[] = [];

  for (let i = 0; i < dates.length; i++) {
    const dateStr = dates[i];

    if (i === 0) {
      formattedDates.push();
      continue;
    }

    const parts = dateStr.split('-'); // Dividir la fecha en partes por '-'
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1; // Restamos 1 porque los meses en JavaScript van de 0 a 11
    const year = parseInt(parts[2]);

    // Crear un objeto Date con los valores obtenidos
    const formattedDate = new Date(year, month, day);
    formattedDates.push(formattedDate); // Añadir la fecha formateada al array
  }

  return formattedDates; // Devolver el array de fechas en formato Date
}

// Función para formatear la fecha en "dd-mm-yy"
function formatDate(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString().slice(-2);
  return `${day}-${month}-${year}`;
}

// Definir las columnas de la tabla
const formattedLabels = computed(() => changeDateFormat(props.labels));
const columns = computed(() => {
  return formattedLabels.value.map((label: Date | null, index: number) => ({
    label: index === 0 ? 'Nombre' : label ? formatDate(label) : '', // Utilizar las etiquetas formateadas o cadena vacía para la primera columna
    field: index === 0 ? 'Name' : `Date ${index}`,
    width: "400px",
    sortable: true,
  }));
});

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
