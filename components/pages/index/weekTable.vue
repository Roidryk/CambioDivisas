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
function changeDateFormat(date: string): string {
  const parts = date.split('-'); // Dividir la fecha en partes por '-'

  // Asegurarse de que el formato de la fecha sea el esperado (dd-m-yyyy)
  if (parts.length === 3) {
    const day = parts[0].padStart(2, '0'); // Obtener el día, rellenando con cero a la izquierda si es necesario
    const month = parts[1].padStart(2, '0'); // Obtener el mes, rellenando con cero a la izquierda si es necesario
    const year = parts[2].slice(2); // Obtener los últimos dos dígitos del año
    return `${day}-${month}-${year}`; // Devolver la fecha en el nuevo formato (dd-mm-yy)
  } else {
    console.error("Formato de fecha inválido. Formato esperado: 'dd-m-yyyy'.");
    return date; // Devolver la fecha sin cambios si el formato es inválido
  }
}

// Aplicar la transformación de formato de fecha a las etiquetas
const formattedLabels = computed(() => {
  return props.labels.map((label: string) => changeDateFormat(label));
});

const transformedContent = computed(() => {
  return transformData(props.content);
});

// Definir las columnas de la tabla
const columns = computed(() => {
  return props.labels.map((label:string, index:number) => ({
    label: formattedLabels.value[index], // Utilizar las etiquetas formateadas
    field: index === 0 ? 'Name' : `Date ${index}`, // Asignar 'Name' para la primera columna y 'Date i' para las siguientes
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

onMounted(() => {
  // Aquí se puede realizar cualquier inicialización adicional
});
</script>
