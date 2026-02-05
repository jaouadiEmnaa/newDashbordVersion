<template>
  <div style="height: 230px">
    <Doughnut :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "vue-chartjs";
import { computed } from "vue";
// Register Chart.js components
ChartJS.register(ArcElement,Tooltip, Legend);

const { dataList,backgroundColorList } = defineProps({
  dataList: {
    type: [Array,Object],
    default: () => [20, 30],
  },
  backgroundColorList: {
    type: [Array,Object],
    default: () => ["rgba(237, 147, 107, 1)", "rgba(214, 214, 214, 1)"],
  },
});



// The chart data
const chartData = computed(() => ({
  datasets: [
    {
      label: "My Dataset",
      data: [...dataList],
      backgroundColor: [
       ...backgroundColorList
      ],
    },
  ],
}));

const chartOptions = computed(() => ({

    layout: {
      padding: {
        top: 12,
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { align: "start", color: "black" },
    datalabels: {
      //position au-dessus
      //espace entre barre et texte
    color: "#7F7F7F",
    font: {
      weight:800,
      size: 12,
    },
    formatter: (value) => value,
  }}}))
// Optional: chart options
</script>
