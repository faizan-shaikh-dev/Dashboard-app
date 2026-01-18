import React, { createContext, useContext, useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";
import toast from "react-hot-toast";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data); 
      console.log(data);
      
    } catch (error) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  //  ADD
  const createProduct = async (data) => {
    await addProduct(data);
    await fetchProducts();
  };

  //  EDIT
  const editProduct = async (id, data) => {
    await updateProduct(id, data);
    await fetchProducts();
  };

  //  DELETE
  const removeProduct = async (id) => {
    await deleteProduct(id);
    await fetchProducts(); 
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        createProduct,
        editProduct,
        removeProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => useContext(ProductContext);
