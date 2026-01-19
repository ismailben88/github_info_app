import axios from "axios"

export const GetRepo =async () => {
    const rep = await axios.get("https://api.github.com/repositories", {
      headers: {
        Authorization: "ismail",
      },
    });
    const data = await rep.data; 
    return data
}