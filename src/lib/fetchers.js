import axios from "./axios";
import { fetchSections, addSections } from "@/db/dbPost";

export async function getsections({queryKey}){
  try{
      const [_key, {id, website}] = queryKey;
      const localData = await fetchSections({queryKey});
      if(localData && localData.length >= 3){ 
        return localData;  
      }
      const url =  `/api/v2/website/${website}/page/${id}/sections`;
      const {data} = await axios.get(url)
      if(data){
        const add = await addSections(data);
        const freshData = await fetchSections({queryKey});
        return freshData;
      }
      return []

  }catch(error){ 
      return error.message;
  }
}