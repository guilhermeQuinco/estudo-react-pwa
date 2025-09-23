import Axios from "axios";

const axios = Axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const fetchProducts = async () => {
  try {
    const response = await axios.get("/product");
    return response.data;
  } catch (error) {
    console.log("Error service/fetchTasks: ", error);
    throw error;
  }
};

export const createProduct = async (payload: {
  name: string;
  meter: number;
}) => {
  try {
    const response = await axios.post("/product/create", payload);
    return response.data;
  } catch (error) {
    console.log("Error service/createProduct: ", error);
    throw error;
  }
};

export const editProduct = async (
  id: number,
  data: { name: string; meter: number }
) => {
  try {
    const response = await axios.put(`/product/edit/${id}`, data);
    return response.data;
  } catch (error) {
    console.log("Error service/editProduct: ", error);
    throw error;
  }
};
