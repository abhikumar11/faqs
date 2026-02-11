import type { Product } from "../utils/Product";
import useDeleteProduct from "../utils/useDeleteProduct";
import useEditProduct from "../utils/useEditProduct";
import useProduct from "../utils/useProducts";

const List = () => {
     const { data, isLoading, isError, error } = useProduct();
     const { mutate:editMutate, data: mutationData } = useEditProduct();
     const { mutate:delmutate, data: deletedData } = useDeleteProduct();

     if (isLoading) return <h2>Loading...</h2>;
     if (isError) return <h2>{error.message}</h2>;

     const handleEdit = (id: string) => {
          editMutate({
               id,
               product: {
                    title: "Updated Title",
                    price: 999,
               },
          });
     };
     const handleDelete = (id: string) => {
          delmutate({ id });
     };
     return (
          <div>
               {mutationData && (
                    <p style={{ color: "green" }}>
                         Updated successfully! Status: {mutationData.status}
                    </p>
               )}
                {deletedData && (
                    <p style={{ color: "red" }}>
                         Deleted successfully! Status: {deletedData.status}
                    </p>
               )}
               <div>
                    {data.map((product: Product) => (
                         <div key={product.id}>
                              <h3>{product.title}</h3>
                              <p>₹ {product.price}</p>
                              <button
                                   onClick={() =>
                                        handleEdit(product.id.toString())
                                   }
                              >
                                   Edit
                              </button>
                              <button
                                   onClick={() =>
                                        handleDelete(product.id.toString())
                                   }
                              >
                                   Delete
                              </button>
                         </div>
                    ))}
               </div>
          </div>
     );
};

export default List;
