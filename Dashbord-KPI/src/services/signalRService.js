
import { io } from "socket.io-client";
export default class SignalRService {

    constructor() {
      this.socket = io(import.meta.env.VITE_APP_URL_socket, {
        withCredentials: true, // Gérer l'authentification si nécessaire
        transports: ["websocket"], // Forcer WebSocket uniquement (évite le polling)
      });
  
      this.socket.on("connect", () => {
        console.log("Socket.IO metrices connected");
      });
  
      this.socket.on("disconnect", () => {
        console.log("Socket.IO disconnected");
      });
  
     
      this.socket.on("metrics", (data) => {
        console.log("Metrics by machine received:", data);
        this.handleMetricsByMachine(data); // Appelez une méthode pour traiter les données
      }); 

       this.socket.on("pickup", (data) => {
        console.log("PickUP Rate received:", data);
        this.handlePickUpRate(data); // Appelez une méthode pour traiter les données
      }); 

       this.socket.on("defects", (data) => {
        console.log("defect received:", data);
        this.handleDefectData(data); // Appelez une méthode pour traiter les données
      });  


        this.socket.on("rejected", (data) => {
        console.log("reject received:", data);
        this.handleRejectData(data); // Appelez une méthode pour traiter les données
      }); 
    }
  
   
    
    handleMetricsByMachine(data) {
      console.log("Handling metrics by machine:", data);
      // Traitez les données reçues ici
    } 

    handlePickUpRate(data){
       console.log("Handling PickUpRate:", data);
    } 

      handleDefectData(data){
       console.log("Handling Defect:", data);
    } 
       handleRejectData(data){
       console.log("Handling Reject:", data);
    }
    sendMessage(message) {
      this.socket.emit("SendMessage", message);
    }
} 



