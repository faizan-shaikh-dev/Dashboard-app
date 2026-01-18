import api from "../api/axios";

export const getProducts = async () => {
  const res = await api.get("/product/all");
  return res.data;
};

export const addProduct = async (data) =>
  api.post("/product/new", data);

export const updateProduct = async (id, data) =>
  api.put(`/product/edit/${id}`, data);

export const deleteProduct = async (id) =>
  api.delete(`/product/delete/${id}`);
