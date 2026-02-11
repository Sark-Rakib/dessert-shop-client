import axios from "axios";

const useAxios = axios.create({
  baseURL: "https://dessert-shop-server-7rlk.vercel.app",
});

const useAxiosSecure = () => {
  return useAxios;
};

export default useAxiosSecure;
