import axios from "axios"

export const getInfo =async (url) => {
    const rep = await axios.get(url,{
        headers: {
            Authorization: "ismail",
        },
      }); 
    const data = await rep.data; 
    return data; 
}