import axios from "axios";
import { toast } from "react-hot-toast";
import { getToken, removeToken } from "./CookiesManagement";
import { removeAllLocalStorageItem } from "./helpers";

const apiClient = axios.create({
  withCredentials: true, 
});

apiClient.interceptors.request.use(
    async (config) => {

      const csrfToken = getToken('csrftoken'); 

      if (
        csrfToken &&
        ['POST', 'PUT', 'PATCH', 'DELETE'].includes(config.method?.toUpperCase() || '')
      ) {
        config.headers['X-CSRFToken'] = csrfToken;
      }
      
      const requiresAuth = config.headers?.authRequired !== false;
    
      if (requiresAuth) {
        const token = await getToken('auth-token'); 
        if (token) {
          config.headers.set('authToken', token.replace(/^"|"$/g, ''));
        }
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
  

apiClient.interceptors.response.use(
  (response) => {
   
    
    const statusCode = response?.data?.status_code;

    if (statusCode === 440 || statusCode === 401) {
      removeAllLocalStorageItem();
          removeToken('auth-token');
          removeToken('csrftoken');
      window.location.href = "/Login";
      toast.error(response?.data?.message);
    }
    return response
  },
  (error) => {
    if (error.response?.data?.status_code === 440 || error.response?.data?.status_code === 401) {
      toast.error("Session expired,Please login again");
     removeAllLocalStorageItem();
         removeToken('auth-token');
         removeToken('csrftoken');
      window.location.href = "/Login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
