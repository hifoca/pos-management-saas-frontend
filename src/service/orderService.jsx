import axios from "axios"
import { BASE_URL } from "@/config/api"

const orderService = async(orderData) => {
  return await axios.post(`${BASE_URL}/orders`, orderData, {withCredentials: true} )
}

export default orderService