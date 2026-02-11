import { useQuery } from "@tanstack/react-query";
import axiosInstance from "./ApiClient";

const fetchData = async () => {
     const { data } = await axiosInstance.get("/products");
     return data;
};
const useProduct = () => {
     return useQuery({
          queryKey: ["products"],
          queryFn: fetchData,
     });
};
export default useProduct;
