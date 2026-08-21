import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getPizzas = async () => {
  const response = await api.get("/pizzas");
  return response.data;
};

export const getIngredients = async () => {
  const response = await api.get("/ingredients");
  return response.data;
};

export default api;