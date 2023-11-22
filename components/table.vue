<template>
    <div>
      <table>
        <tbody>
          <tr>
            <th v-for="nameLabel in labels" :key="nameLabel">{{ nameLabel }}</th>
          </tr>
          <tr v-for="(column, value) in data" :key="id">
            <td>{{ value }}</td>
            <td v-for="name in column" :key="name">{{ name }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  
  <script>
  export default {
    props: {
        data: {
        type: Array,
        required: true,
        },
        labels: {
          type: Array,
          required: true,
        },
    },
  };
  </script>
  
  <style scoped>
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th{
    color: var(--headertextcolor-color);
  }

  th, td {
    padding: 10px;
    text-align: left;
  }
  </style>
  