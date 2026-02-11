import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "./ApiClient";
import type { Product } from "./Product";

const deleteProduct = async ({id}:{id:string}): Promise<Product> => {
     const { data } = await axiosInstance.delete(`/products/${id}`);
     return data;
};
const useDeleteProduct = () => {
     const queryClient = useQueryClient();
     return useMutation({
          mutationFn: deleteProduct,
          onSuccess: () => {
               queryClient.invalidateQueries({ queryKey: ["products"] });
          },
     });
};
export default useDeleteProduct;
