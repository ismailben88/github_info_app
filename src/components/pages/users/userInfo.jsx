import React, { useEffect, useState } from "react";
import { getInfo } from "../../services/getInfo";
import { useParams } from "react-router-dom";

function UserInfo(){   
    const { id } = useParams();
    const url = `https://api.github.com/user/${id}`; 
  const [info, setInfo] = useState(null);

  const getdata = async () => {
    await getInfo(url).then((rep) => setInfo(rep));
  };
//   console.log(info);

  useEffect(() => {
    getdata().catch((error) => console.log(error));
  },[]);
  if (!info) return null;
  return (
    <div className="infoRepo">
      {info.length == 0 ? <p>lodding...</p> : ""}
      <div className="img">
        <img src={info.avatar_url} alt="" />
      </div>
      <div className="info">
        <h1>{info.name}</h1>
        <h4>
          {/* owner :<span className="nodId">{info.owner.node_id}</span> */}
        </h4>
        <p>{info.description}</p>
        <a href={info.html_url} target="blanck">
          View on GitHub
        </a>
        <div className="folwing">
          <p>followers : {info.followers}</p>
          <p>following : {info.following}</p>
        </div>
      </div>
    </div>
  );
}

export default UserInfo;
