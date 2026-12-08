import axios from 'axios';
import { BASE_URL } from '@/config/api';

export const getPaymentStatus = (invoiceNumber) => {
    return axios.get(`${BASE_URL}/payment/status/success`, {
        params: {
            invoice: invoiceNumber
        },
        withCredentials: true
    });
};