import axiosInstance from "./axiosInstance";
import axios from "axios";

// 🔹 Register User
export const registerUser = (data) => {
  return axiosInstance.post("/auth/register", data);
};

// Login user 
export const loginUser = (data) =>{
    return axiosInstance.post("/auth/login",data)
}

export const getUserInfo = (data) =>{
    return axiosInstance.get("/auth/getUserInfo",data)
}