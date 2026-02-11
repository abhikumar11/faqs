import axios from "axios";

const axiosInstance = axios.create({
     baseURL: "https://fakestoreapi.com",
     headers: {
          "Content-Type": "application/json",
     },
     timeout: 10000,
});
axiosInstance.interceptors.request.use(
     (config) => {
          const token = localStorage.getItem("token");
          if (token) {
               config.headers.Authorization = `Bearer ${token}`;
          }
          return config;
     },
     (error) => Promise.reject(error),
);
axiosInstance.interceptors.response.use(
     (response) => response,
     (error) => {
          if (!error.response) {
               console.error("Network Error");
               alert("Network Error. Please check your connection.");
               return Promise.reject(error);
          }
          const { status, data } = error.response;
          switch (status) {
               case 400:
                    console.error("Bad Request:", data?.message);
                    break;
               case 401:
                    console.error("Unauthorized");
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                    break;
               case 403:
                    console.error("Forbidden Access");
                    alert("You don’t have permission to access this.");
                    break;
               case 404:
                    console.error("Resource Not Found");
                    break;

               case 500:
                    console.error("Server Error");
                    alert("Something went wrong on the server.");
                    break;

               default:
                    console.error("Unexpected Error:", status);
          }
          return Promise.reject(error);
     },
);
export default axiosInstance;
