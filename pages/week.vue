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

onMounted(async () => {
  const cryptoIds = ["bitcoin", "ethereum", "ripple", "litecoin", "cardano"];
  const startDate = "2023-01-01";
  const endDate = "2023-01-07";

  const fetchData = async (id: string) => {
    if (id === "bitcoin") {
      return [0, 1.4, 1.17, 1.63, 1.58, 1.31, 1.9];
    } else if (id === "ethereum") {
      return [0, 2.1, 1.8, 2.4, 2.35, 2.08, 2.6];
    } else if (id === "ripple") {
      return [0, 0.9, 0.75, 1.1, 1.05, 0.78, 1.2];
    } else if (id === "litecoin") {
      return [0, 1.6, 1.37, 1.83, 1.78, 1.51, 1.99];
    } else if (id === "cardano") {
      return [0, 1.2, 0.97, 1.43, 1.38, 1.11, 1.5];
    } else {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${id}/market_chart/range?vs_currency=eur&from=${startDate}&to=${endDate}`
      );
      const result = await response.json();
      return result.prices.map((price: number) => price[1]);
    }
  };

  const cryptocurrencies = await Promise.all(
    cryptoIds.map(async (id) => {
      const quantity = Math.floor(Math.random() * 10) + 1;
      const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=eur&ids=${id}`);
      const data = await response.json();
      const current_price = data[0].current_price;

      const weekly_historyPromise = fetchData(id);
      const weekly_history = await weekly_historyPromise;

      const total_value = quantity * current_price;

      return {
        id,
        name: id,
        weekly_history,
        quantity,
        current_price,
        total_value,
        weekly_change: 0,
      };
    })
  );

  data.value.data = cryptocurrencies;

  data.value.totalValue = data.value.data.reduce((total, crypto) => {
    return total + crypto.total_value;
  }, 0);

  data.value.weeklyChange = data.value.data.reduce((total, crypto) => {
    return total + crypto.weekly_change;
  }, 0);

  updateWeeklyChange();
});

const updateWeeklyChange = async () => {
  for (const crypto of data.value.data) {
    const weekly_prices = fetchData(crypto.id);
    crypto.weekly_history = weekly_prices;

    const lastWeekPrice = weekly_prices[weekly_prices.length - 1];
    const currentPrice = crypto.current_price;
    const weeklyChange = ((currentPrice - lastWeekPrice) / lastWeekPrice) * 100 || 0;

    crypto.weekly_change = weeklyChange;
  }

  data.value.weeklyChange = data.value.data.reduce((total, crypto) => {
    return total + crypto.weekly_change;
  }, 0);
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