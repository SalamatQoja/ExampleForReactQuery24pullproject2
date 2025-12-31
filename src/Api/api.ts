import axios from "axios";

// export const BASE_URL =
//     import.meta.env.VITE_APP_BASE_URL || "https://24pullrequests.com";


export const api = axios.create({
    baseURL: "/",
    timeout: 10000,
})