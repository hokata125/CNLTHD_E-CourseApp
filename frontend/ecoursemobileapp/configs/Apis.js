import axios from "axios";

const BASE_URL = "http://10.0.2.2:8000"; //'https://cs2401ecourseapp.onrender.com/';

export const endpoints = {
  categories: "/categories/",
  courses: "/courses/",
};

export default axios.create({
  baseURL: BASE_URL,
});
