<script setup lang="ts">
import { onMounted, ref } from "vue";
import { TwDatatableClient, TwButton } from "vue3-tailwind";

const data = ref({
  column: [
    {
      label: "Nombre",
      field: "name",
      width: "400px",
      sortable: true,
    },
    {
      label: "01-01-2023",
      field: "quantity",
      width: "400px",
      sortable: false,
    },
    {
      label: "02-01-2023",
      field: "quantity",
      width: "400px",
      sortable: false,
    },
    {
      label: "03-01-2023",
      field: "quantity",
      width: "400px",
      sortable: false,
    },
    {
      label: "04-01-2023",
      field: "quantity",
      width: "400px",
      sortable: false,
    },
    {
      label: "05-01-2023",
      field: "quantity",
      width: "400px",
      sortable: false,
    },
    {
      label: "06-01-2023",
      field: "quantity",
      width: "400px",
      sortable: false,
    },
    {
      label: "07-01-2023",
      field: "quantity",
      width: "400px",
      sortable: false,
    },
  ],
  data: [],
  limit: 5,
  search: "",
  selected: [],
  sortBy: "name",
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
  totalValue: 0,
  weeklyChange: 0,
});

const datatableHook = (arg: any) => {
  arg();
};

</script>

<template>
  <div>
    <h2 class="text-2xl font-bold">Tabla de Criptomonedas</h2>
    <hr class="my-2 border dark:border-gray-700" />
    <TwDatatableClient
      class="!dark:text-gray-200"
      v-model:search="data.search"
      v-model:limit="data.limit"
      v-model:selected="data.selected"
      v-model:sort-by="data.sortBy"
      v-model:sort-type="data.sortType"
      :column="data.column"
      :data="data.data"
      :setting="data.setting"
      @datatable:column-hook="datatableHook"
    >
      <template #row="{ column, data }">
        <template v-if="column.field === 'name'">
          {{ data.name }}
        </template>
        <template v-if="column.field === 'weekly_history'">
          <div v-for="(price, index) in data.weekly_history" :key="index">
            Día {{ index + 1 }}: {{ price }}
          </div>
        </template>
        <template v-if="column.field === 'quantity'">
          {{ data.quantity }}
        </template>
        <template v-if="column.field === 'current_price'">
          {{ data.current_price }}
        </template>
        <template v-if="column.field === 'total_value'">
          {{ data.total_value }}
        </template>
        <template v-if="column.field === 'weekly_change'">
          <span :class="{ 'text-green-500': data.weekly_change > 0, 'text-red-500': data.weekly_change < 0 }">
            {{ data.weekly_change.toFixed(2) }}%
          </span>
        </template>
        <template v-if="column.field === 'action'">
          <div class="flex gap-2 justify-center">
            <TwButton variant="primary" class="border border-gray-900">
              Editar
            </TwButton>
            <TwButton variant="danger">Eliminar</TwButton>
          </div>
        </template>
      </template>
    </TwDatatableClient>
    <hr class="my-2 dark:border-gray-700" />
    <div>
      <div class="flex gap-2">
        <div class="w-32">Datos Seleccionados</div>
        <div>: {{ data.selected }}</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Ordenar Por</div>
        <div>: {{ data.sortBy }}</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Tipo de Orden</div>
        <div>: {{ data.sortType }}</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Buscar</div>
        <div>: {{ data.search }}</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Valor Total</div>
        <div>: {{ data.totalValue.toFixed(2) }} EUR</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Cambio Semanal Aprox.</div>
        <div>: {{ data.weeklyChange.toFixed(2) }}%</div>
      </div>
    </div>
  </div>
</template>