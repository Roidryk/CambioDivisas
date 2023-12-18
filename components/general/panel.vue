<template>
  <div :class="tailwindClass">
    <div class="p-2 rounded-lg bg-white dark:bg-gray-800 shadow flex justify-between gap-2 h-full">
      <div class="from-gray-600 to-gray-900 rounded-lg text-white p-2 flex items-center justify-center px-4">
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
  },
};
</script>