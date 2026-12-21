import axios from "./axios";
import { redirect } from "react-router";

export const csrf = ()=> axios.get('/sanctum/csrf-cookie');

export const getLoggedInUser = async () => {
  try {
    const {data}= await axios.get('/api/user')
    return data;
  } catch (error) {
      if(error.response?.status === 422){
        return error.response.data;
      }
      return error
  }
}

export const logOut = async()=> {
  const {data} = await axios.post('/api/logout')
  if(data){
    throw new redirect('/')
  }
}
