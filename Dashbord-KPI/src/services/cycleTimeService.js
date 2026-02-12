import axios from "axios";
const API_BASE_URL_AllProduct =`${import.meta.env.VITE_APP_URL_Workorder}/Product`;
const API_BASE_URL_Product =`${import.meta.env.VITE_APP_URL}/Products/ProductsNames`;
//const API_BASE_URL_Line = `${process.env.VUE_APP_URL_Line}`;
const API_BASE_URL_AddProduct =`${import.meta.env.VITE_APP_URL}/Products`;
const API_BASE_URL_PutProduct=`${import.meta.env.VITE_APP_URL}/Products`;
const API_BASE_URL_UploadFile=`${import.meta.env.VITE_APP_URL}/components/upload`;


export const cycleTimeService = {
  fetchAllProducts() {
    return axios.get(`${API_BASE_URL_AllProduct}`);
  }, 

   fetchProducts() {
 
    return axios.get(`${API_BASE_URL_Product}`);
  },

 

  postProduct(product) {
  return axios.post(
    API_BASE_URL_AddProduct,
    JSON.stringify(product), // 
    {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      }
    }
  );
  },

 


 fetchCycleTime(pageNumber = 1, pageSize = 5,productName,lineName) {
  const params = {
    pageSize: pageSize,
    pageNumber: pageNumber,

  };  // ajoute productName seulement si défini
  if (productName) {
    params.productName = productName;
  }

  if(lineName){
    params.lineName=lineName;
  }

  return axios.get(API_BASE_URL_AddProduct, {
    params: params,
    headers: {
      accept: "application/json",
    },
  });
},



  updateCycleTime({ id, productName, cycleTime, lineName="Deltec THT Line" }) {
    return axios.put(
      API_BASE_URL_PutProduct,
      {
        "id":id,
        "lineName":lineName,
        "productName":productName,
        "cycleTime":cycleTime,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "text/plain",
        },
      }
    );
  },

  deleteCycleTime(id) {
    return axios.delete(API_BASE_URL_PutProduct, {
      params: { id },
      headers: {
        Accept: 'text/plain'
      }
    });
  } ,



  uploadFile(formData){
    return axios.post(
    API_BASE_URL_UploadFile,
   formData,
   
  );
  }
};



