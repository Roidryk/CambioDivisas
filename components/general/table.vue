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

const props = defineProps(['transformedContent', 'labels', 'setting', 'columns']);
const { transformedContent, setting, columns} = props;

const datatableHook = (arg: any) => {
  arg();
};

</script>
