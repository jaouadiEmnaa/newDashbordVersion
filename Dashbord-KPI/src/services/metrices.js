import axios from "axios";
const API_BASE_URL_getMetrices = `${
  import.meta.env.VITE_APP_URL
}/ProductionMetrics/Metrics`;
const API_BASE_URL_getDefects = `${
  import.meta.env.VITE_APP_URL
}/ScrapComponents/Defects`;
const API_BASE_URL_getRejects = `${
  import.meta.env.VITE_APP_URL
}/ScrapComponents/Rejects`;

const API_BASE_URL_getPickUpRate = `${
  import.meta.env.VITE_APP_URL
}/Shifts/PickupRate`;

const API_BASE_URL_GetMachines = `${
  import.meta.env.VITE_APP_URL
}/Machine/names`;

export const metricesService = {
  fetchMetrices(machineName) {
    return axios.get(API_BASE_URL_getMetrices, {
      params: {
        machineOrLineName: machineName,
      },
    });
  },

  fetchRejects() {
    return axios.get(`${API_BASE_URL_getRejects}`);
  },

  fetchDefects() {
    return axios.get(`${API_BASE_URL_getDefects}`);
  },

  fetchPickRate() {
    return axios.get(`${API_BASE_URL_getPickUpRate}`);
  },

  getMachines() {
    return axios.get(`${API_BASE_URL_GetMachines}`);
  },
};
