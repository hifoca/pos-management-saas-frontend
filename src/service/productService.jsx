import axios from "axios"
import { BASE_URL } from "@/config/api"

//Cho phép request gửi kèm thông tin xác thực (credentials) của trình duyệt, phổ biến nhất là Cookie.
export const getAllProducts = async(keyword, page, category)=> {
    return await axios.get(`${BASE_URL}/products?keyword=${keyword}&category=${category}&page=${page}`, {
        withCredentials: true
    })
}