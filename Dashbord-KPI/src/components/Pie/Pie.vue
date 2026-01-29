<template>
  <div style="width: 100%; height: 250px">
    <Bar
      :key="chartKey"
      ref="chart"
      :options="chartOptions"
      :data="chartData"
      :plugins="chartPlugins"
      
    />
  </div>
</template>

<script setup>
import { Bar } from "vue-chartjs";
import { computed } from "vue";
import ChartDataLabels from "chartjs-plugin-datalabels";
import {
  Chart as ChartJS,
  Tooltip,
  BarElement,
  Legend,
  CategoryScale,
  LinearScale,
  TimeScale,
  TimeSeriesScale,
} from "chart.js";
import "chartjs-adapter-date-fns";

ChartJS.register(
  Tooltip,
  BarElement,
  Legend,
  CategoryScale,
  LinearScale,
  TimeScale,
  TimeSeriesScale,
);

const { data, shiftName, labels } = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
  labels: {
    type: Array,
    default: () => [],
  },
  shiftName: {
    type: String,
    default: "",
  },
});

//const labels = ["2026-01-29T08:00:00","2026-01-29T09:00:00","2026-01-29T12:00:00"];
const showLabels = true;
const labelColor = "#000";


// Chart Data
const chartData = computed(() => ({
  labels: labels,
  datasets: [
    {
      label: "Planned Productivity",
      backgroundColor: "#EAEAEA",
      data: data[0], // nombres, pas strings
      borderWidth: 0.2,
      borderRadius: 10,
    },
    {
      label: "Productivity",
      backgroundColor: "rgba(23, 155, 174, 1)",
      data: data[1],
      borderWidth: 0.2,
      borderRadius: 10,
    },
  ],
}));

// Chart Options
const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  barPercentage: 0.7,
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      align: "start",
      labels: {
        color: "rgb(0,0,0)", // fontColor remplacé par color dans Chart.js v3+
        font: { size: 14 },
        usePointStyle: true,
        boxWidth: 5,
        boxHeight: 3,
      },
    },
    datalabels: showLabels
      ? {
          anchor: "end",
          align: "top",
          color: labelColor,
          padding: -5,
          font: { weight: "bold", size: 12 },
          formatter: (value) => `${value}`,
        }
      : false,
  },
  elements: { bar: { borderSkipped: false } },
  scales: {
    x: {
      type: "time",
      time: {
        unit: "hour",
        displayFormats: { hour: "HH:mm" },
        tooltipFormat: "PPpp",
      },
      min:getShiftTimeRange(shiftName).startTime,
      max:getShiftTimeRange(shiftName).endTime,
      grid: { display: false },
      ticks: {
        autoSkip: true,
        maxTicksLimit: 10,
        font: { size: 13, weight: 750 },
      },
    },
    y: {
      beginAtZero: true,
      grid: { display: false },
      ticks: { font: { size: 13, weight: 750 } },
    },
  },
}));

function getShiftTimeRange(shiftName) {
  console.log("Morning");
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const nextDay = String(today.getDate() + 1).padStart(2, "0");

  const shiftTimes = {
    Morning: {
      startTime: `${year}-${month}-${day}T06:00:00`,
      endTime: `${year}-${month}-${day}T14:00:00`,
    },
    Afternoon: {
      startTime: `${year}-${month}-${day}T14:00:00`,
      endTime: `${year}-${month}-${day}T22:00:00`,
    },
    Night: {
      startTime: `${year}-${month}-${day}T22:00:00`,
      endTime: `${year}-${month}-${nextDay}T06:00:00`,
    },
  };

  return shiftTimes[shiftName] || shiftTimes.Morning; // Par défaut, Morning
}
</script>
