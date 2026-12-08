import axios from "axios"
import { BASE_URL } from "@/config/api"
export const getListCustomer = async()=>{
    return await axios.get(`${BASE_URL}/customers`, {withCredentials: true})
}