<template>
    <div>
      <Table :data="datosTabla" :labels="labels" />
    </div>
  </template>
  
  <script>
  import Table from '/components/custom/table.vue';
  
  export default {
    components: {
      Table,
    },
    data() {
      return {
        labels: ["01-1-2023", "01-2-2023", "03-1-2023", "04-1-2023", "05-1-2023", "06-1-2023", "07-1-2023"],
        datosTabla: [
          ["juanito", "1231", "22", "33", "12", "231"],
          ["3", "784", "11", "4332", "3", "1"],
          ["2", "784", "11", "4332", "3", "1"],
          ["a", "784", "11", "4332", "3", "1"],
          ["zxd", "784", "11", "hola que tal", "3", "1"],
          ],
      };
    },
  };
  </script>
