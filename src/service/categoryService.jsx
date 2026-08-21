import axios from "axios"
import { BASE_URL } from "@/config/api"


export const getCategoryAll = async()=>{
    return await axios.get(`${BASE_URL}/category`, {
        withCredentials: true
    }) 
}