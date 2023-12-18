<template>
    <h1 class="text-3xl font-bold">{{ title }}</h1>
    <hr class="my-2 border dark:border-gray-700" />
</template>
  
  <script>
  export default {
    props: {
      title: {
        type: String,
        default: "Title",
      },
    },
  };
  </script>