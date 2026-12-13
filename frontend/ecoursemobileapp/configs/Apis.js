import axios from  "axios";

const BASE_URL = 'https://cs2401ecourseapp.onrender.com/';

export const endpoints = {
    'categories': '/categories/',
    'courses': '/courses/',
}

export default axios.create({
    baseURL: BASE_URL,
})