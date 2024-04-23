<template>
  <div :class="tailwindClass">
    <div class="p-2 rounded-lg bg-white dark:bg-gray-800 shadow flex flex-col gap-2 h-full">
      <h2 class="font-medium mb-2"> {{ titlePanel }} </h2>
      <div class="flex-grow flex flex-col items-center">
        <slot></slot>
      </div>
    </div>
  </div>
</template>


<script>
export default {
  props: {
    tailwindClass: {
      type: String,
      required: true,
    },

    titlePanel: String,
  },
};
</script>