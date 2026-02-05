<template>
  <div style="width:100%; height:250px">
  <Line
    :key="chartKey"
    ref="chart"
    :options="chartOptions"
    :data="chartData"
    :plugins="chartPlugins"
  />
</div>
</template>

<script setup>
import { Line } from "vue-chartjs";
import { computed,ref } from "vue";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  TimeScale,
} from "chart.js";

import "chartjs-adapter-date-fns";
import ChartDataLabels from "chartjs-plugin-datalabels";
//import { computed } from 'vue'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  TimeScale,
  LineElement,
  Title,
  Tooltip,
); 

const graphColor = ref("");

const { data, labels, shiftName}=defineProps({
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
  showLabels: {
    type: Boolean,
    default: true,
  },
});

const chartData = computed(() => ({
  labels: labels,
  datasets: [
    {
      data:data,
      borderWidth: 3,
      fill: false,
      borderColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 200);
        gradient.addColorStop(0, "rgba(79,196,193,1)");
        gradient.addColorStop(0.5, "rgba(247,163,103,1)");
        gradient.addColorStop(0.9, "rgba(255,122,119,1)");
        return gradient;
      },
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
    anchor: "end",   //colle le texte en haut de la barre
    align: "top",    //position au-dessus
    offset:-6,       //espace entre barre et texte
    color: "#7F7F7F",
    font: {
      weight:800,
      size: 12,
    },
    formatter: (value) => value,
  },
    },
    scales: {
      x: {
        display: true,
        type: "time", // Utilisation d'un axe de type 'time'
        time: {
          unit: "hour", // Définir les unités (minute, hour, etc.)
          stepSize: 60, // Intervalle entre les ticks en minutes
          displayFormats: {
            minute: "HH:mm", // Format d'affichage des ticks
          },
        },
        //grid: { display: false },
        border: { display: false },
        ticks: {
          callback: function (value) {
            // Convertir la valeur en format 24 heures
            return new Date(value).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              hour12: false, // Désactiver le format AM/PM
            });
          },
          font: {
            //family: "Arial", // Changer la police
            weight: 700, // Mettre en gras
            size: 13,
          },
        },
        min: getShiftTimeRange(shiftName).startTime, // Heure minimale à 14:00
        max: getShiftTimeRange(shiftName).endTime,
      }, // Heu
      y: {
        display: true,
        border: { display: false },
        min: 0, // Fixe la valeur minimale à 0
        max: 100, // Fixe la valeur maximale à 100
        ticks: {
          stepSize: 10, // Intervalles de 10 unités
          font: {
            size: 12,
            weight: 750, // Taille des étiquettes sur l'axe Y
          },
        },
      },
    },
  }))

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

function getCssVariable(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

</script>
