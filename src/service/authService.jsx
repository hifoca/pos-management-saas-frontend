import axios from "axios";



const BASE_URL = "http://localhost:8080/api/v1";

export const login = async(data) => {
  return await axios.post(`${BASE_URL}/auth/login`, data, {
    withCredentials: true,
  });
};

export const getProfile = () => {
  return axios.get(`${BASE_URL}/users/profile`, {
    withCredentials: true,
  });
};


export const logout = () => {
  return axios.post(
    `${BASE_URL}/auth/logout`,
    {},
    {
      withCredentials: true,
    }
  );
};
