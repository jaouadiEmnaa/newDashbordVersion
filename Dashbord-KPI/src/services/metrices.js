import axios from "axios";
const API_BASE_URL_getMetrices = `${import.meta.env.VITE_APP_URL
  }/ProductionMetrics/Metrics`;
const API_BASE_URL_getDefects = `${import.meta.env.VITE_APP_URL
  }/ScrapComponents/Defects`;
const API_BASE_URL_getRejects = `${import.meta.env.VITE_APP_URL
  }/ScrapComponents/Rejects`; 

  const API_BASE_URL_getPickUpRate = `${import.meta.env.VITE_APP_URL
  }/Shifts/PickupRate`;


export const metricesService = {
  fetchMetrices() {
    return axios.get(`${API_BASE_URL_getMetrices}`);
  },

  fetchRejects() {
    return axios.get(`${API_BASE_URL_getRejects}`);
  },

  fetchDefects() {
    return axios.get(`${API_BASE_URL_getDefects}`);
  },

  fetchPickRate(){
    return axios.get(`${API_BASE_URL_getPickUpRate}`);
  }
};
