<template>
  <table :style="{ width }">
    <!-- HEADER -->
    <thead>
      <tr>
        <th
          v-for="(column, index) in columnsName"
          :key="index"
          :style="{ width: columnsWidth[index], textAlign: 'center' }"
        >
          {{ column }}
        </th>
      </tr>
    </thead>

    <!-- BODY -->
    <tbody>
      <tr v-for="(row, id) in dataList" :key="id">
        <td
          v-for="(col, colIndex) in columnsName"
          :key="colIndex"
          :style="{ width: columnsWidth[colIndex], textAlign: 'center' }"
        >
          {{ row[col] }}
        </td>
      </tr>
    </tbody>
  </table>
</template>


<script>
  import './list.scss';
export default {
  props: {
    width: {
      type: String,
      default: "",
    },
    dataList: {
      type: Array,
      default: () => [],
    },
    columnsName: {
      type: Array,
      default: () => [],
    }, 

     columnsWidth: {
      type: Array,
      default: () => [],
    },
  },
};
</script>
