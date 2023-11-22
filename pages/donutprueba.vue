<template>
  <div>
    <DonutChart :chartLabels="['a', 'b', 'c']" :chartData="['10', '20', '50']"/>
  </div>
</template>

<script>
import DonutChart from '/components/charts/donut.vue';

export default {
  components: {
    DonutChart,
  }
}

</script>

