<script setup lang="ts">
import { ref } from "vue";

import type {
  DatatableColumn,
  DatatableData,
  TwButton,
  TwDatatableServer,
} from "vue3-tailwind";


const data = ref({
  column: [
    {
      label: "Nombre",
      field: "name",
      width: "400px",
      sortable: true,
    },
    {
      label: "Símbolo",
      field: "symbol",
      width: "200px",
      sortable: true,
    },
    {
      label: "Precio (USD)",
      field: "price_usd",
      width: "200px",
      sortable: true,
    },
    {
      label: "Cambiar 24h (%)",
      field: "percent_change_24h",
      width: "200px",
      sortable: true,
    },
    {
      label: "Acción",
      field: "action",
      width: "200px",
      sortable: false,
    },
  ] as Array<DatatableColumn>,
  data: [] as Array<DatatableData>,
  limit: 5,
  offset: 0,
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
});

const fetchData = async () => {
  const baseUrl = "https://api.coingecko.com/api/v3/coins/markets";
  const ids = ["bitcoin", "ethereum", "ripple", "litecoin", "cardano"];
  const response = await fetch(
    `${baseUrl}?vs_currency=usd&ids=${ids.join(
      ","
    )}&order=market_cap_desc&per_page=${data.value.limit}&page=${
      data.value.offset / data.value.limit + 1
    }`

  );
  const responseJson = await response.json();
  return {
    data: responseJson.map((crypto: any) => ({
      name: crypto.name,
      symbol: crypto.symbol,
      price_usd: crypto.current_price,
      percent_change_24h: crypto.price_change_percentage_24h,
      action: null, // Puedes personalizar esta propiedad según tus necesidades
    })),
    totalData: responseJson.length,
  };
};

const sortClick = (event: any) => {
  const sortBy = data.value.sortBy;
  const sortType = data.value.sortType;
  const sortByNew = event;
  const sortTypeNew =
    event === sortBy ? (sortType === "asc" ? "desc" : "asc") : "asc";

  data.value = { ...data.value, sortBy: sortByNew, sortType: sortTypeNew };
};
</script>

<template>
  <!-- ... tu código existente ... -->
</template>
