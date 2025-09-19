import Axios from "axios";

const axios = Axios.create({
  baseURL: "http://localhost:8000",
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

export const createTask = async (payload: { name: string; meter: number }) => {
  try {
    const response = await axios.post("/product/create", payload);
    return response.data;
  } catch (error) {
    console.log("Error service/createProduct: ", error);
    throw error;
  }
};

export const editTask = async (id: number, completed: boolean) => {
  try {
    const response = await axios.patch("/task/edit/" + id, {
      completed,
    });
    return response.data;
  } catch (error) {
    console.log("Error service/editTask: ", error);
    throw error;
  }
};
