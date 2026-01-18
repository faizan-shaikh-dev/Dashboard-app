import api from "../api/axios";

export const loginAdmin = async (data) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};
