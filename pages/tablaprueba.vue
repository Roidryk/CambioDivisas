<template>
  <div>
    <Table :content="datosTabla" :labels="['a', 'dia 1', 'dia 2', 'dia 3', 'dia 4', 'dia 5', 'dia 6','dia 7']" />
  </div>
</template>

<script>
import Table from '../components/table.vue';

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
