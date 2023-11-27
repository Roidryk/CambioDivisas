<template>
    <div>
      <Table :data="datosTabla" :labels="['a', 'b', 'c' , 'pepito' , 'e' , 'f' , 'g'] "/>
    </div>
  </template>
  
  <script>
  import Table from '/components/table.vue';
  
  export default {
    components: {
      Table,
    },
    data() {
      return {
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
  