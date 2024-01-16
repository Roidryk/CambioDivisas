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
        <template v-else-if="column.field === 'action'">
          <div class="flex gap-2 justify-center">
            <TwButton variant="primary" class="border border-gray-900">
              Edit
            </TwButton>
            <TwButton variant="danger"> Delete </TwButton>
          </div>
        </template>
      </template>
    </TwDatatableClient>
    <hr class="my-2 dark:border-gray-700" />
  </div>
</template>

<script setup lang="ts">
import { TwDatatableClient, TwButton } from "vue3-tailwind";
import { ref, onMounted } from "vue";


const props = defineProps(['content', 'labels']);
const { content, labels } = props;
const VARIABLE_NAME = "variable_";

function transformData(content: string | any[]) {
  
  let result = [];

  for (let i = 0; i < content.length; i++) {

    let obj = {
      labels: "VARIABLE_NAME=" + (i + 1) 
    };

    for (let j = 0; j < content[i].length; j++) {

      obj["variable_" + (j + 1)] = content[i][j];
    }
    result.push(obj);
  }
  return result;
}

let resultTransformed = transformData(content);

const data = ref({
  column: [
    ...labels.map((label, index) => ({
      label,
      field: `variable_${index + 1}`,
      width: "400px",
      sortable: true,
    })),
  ],
  
  data: [],
  limit: 5,
  search: "",
  selected: [],
  sortBy: "status",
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

const datatableHook = (arg: any) => {
  arg();
};

onMounted(() => {
  data.value.data = resultTransformed;
});

</script>
