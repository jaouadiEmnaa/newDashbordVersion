import axios from "axios";
const API_BASE_URL_getMetrices =`${import.meta.env.VITE_APP_URL}/ProductionMetrics/Metrics`;


export const metricesService = {
  fetchMetrices() {
    return axios.get(`${API_BASE_URL_getMetrices}`);
  }, }