import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "./ApiClient";
import type { Product } from "./Product";

const editProduct = async ({
     id,
     product,
}: {
     id: string;
     product: Partial<Product>;
}): Promise<Product> => {
     const { data } = await axiosInstance.put(`/products/${id}`, product);
     return data;
};
const useEditProduct = () => {
     const queryClient = useQueryClient();
     return useMutation({
          mutationFn: editProduct,
          onSuccess: () => {
               queryClient.invalidateQueries({ queryKey: ["products"] });
          },
     });
};
export default useEditProduct;
