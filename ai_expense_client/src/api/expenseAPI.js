// import axios from "axios";

// const API = "http://localhost:5000/api/expenses";

// export const addExpense = (data) => axios.post(`${API}/add`, data);

// export const getAllExpenses = () => axios.get(`${API}/all`);

// export const updateExpense = (id, data) => axios.put(`${API}/update/${id}`, data);

// export const deleteExpense = (id) => axios.delete(`${API}/delete/${id}`);


import axios from "axios";
import axiosInstance from "./axiosInstance";

// 🔹 
export const addExpense = (data) => {
  return axiosInstance.post("/expense/add", data);
};

export const getAllExpenses = () => {
  return axiosInstance.get("/expense/all");
};

export const updateExpense = (id,data) => {
  return axiosInstance.put(`/expense/update/${id}`, data);
};

export const deleteExpense = (id) => {
  return axiosInstance.delete(`/expense/delete/${id}`);
};
export const getWeeklyExpenses = () => {
  return axios.get("/api/expenses/weekly", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });
};

