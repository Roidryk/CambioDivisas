<template>
  <div>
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
        <template v-if="column.field in data">
          {{ data[column.field] }}
        </template>
        <template v-else-if="column.field">
          {{ data[column.field] }}
        </template>
        <template v-else-if="column.field === 'action'">
          <div class="flex gap-2 justify-center">
            <TwButton variant="primary" class="border border-gray-900">
              Edit
            </TwButton>
            <TwButton variant="danger">Delete</TwButton>
          </div>
        </template>
      </template>
    </TwDatatableClient>
    <hr class="my-2 dark:border-gray-700" />
    <div>
      <div class="flex gap-2">
        <div class="w-32">Selected Data</div>
        <div>: {{ data.selected }}</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Order By</div>
        <div>: {{ data.sortBy }}</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Order Type</div>
        <div>: {{ data.sortType }}</div>
      </div>
      <div class="flex gap-2">
        <div class="w-32">Search</div>
        <div>: {{ data.search }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { TwDatatableClient, TwButton } from "vue3-tailwind";
import { ref, onMounted } from "vue";

const props = defineProps(['content', 'labels']);
const { content, labels } = props;

const data = ref({
  column: [
    {
      label: "Nombre",
      field: "name",
      width: "400px",
      sortable: true,
    },
    ...labels.map((label, index) => ({
      label,
      field: `day_${index + 1}`,
      width: "400px",
      sortable: true,
    })),
  ],
  

});

const datatableHook = (arg: any) => {
  arg();
};

onMounted(() => {
  data.value.data = content;
});
</script>