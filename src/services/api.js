import axios from "axios";

export const JavaAPI = axios.create({
    baseURL: "http://localhost:8080/SpamDetector"
});

export const PythonAPI = axios.create({
    baseURL: "http://localhost:8000"
});