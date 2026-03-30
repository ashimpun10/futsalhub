import axios from "axios";

export const axiosClient = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});


axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const isRefreshRequest = originalRequest.url?.includes("/refresh-token/");
    
    if (error.response?.status === 401 && !originalRequest._retry && !isRefreshRequest) {
      originalRequest._retry = true;

      try {
        const res = await axiosClient.post("/refresh-token/");

        console.log("Token refreshed:", res.data);
        // retry original request
        return axiosClient(originalRequest);

      } catch (err) {
        console.log("Refresh failed",err);
        // logout user
      }
    }

    return Promise.reject(error);
  }
);
