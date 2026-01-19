import React, { useEffect, useState } from "react";
import { getInfo } from "../services/getInfo";
import { useNavigate, useParams } from "react-router-dom";

function RepoInfo() {
  const { id } = useParams(); 
  const navigate=useNavigate() ;
  const url = `https://api.github.com/repositories/${id}`;
  const [info, setInfo] = useState(null);
  const [copid, setCopied] = useState(false);
  const getdata = async () => {
    await getInfo(url).then((rep) => setInfo(rep));
  }; 
  console.log(info);
  const chageContent = () => {
    navigator.clipboard.writeText(info.ssh_url);
    setCopied(true);
      setTimeout(
        ()=>setCopied(false) ,1000
    )
  };
  useEffect(() => {
    getdata().catch(error=>console.log(error));
  }, []);

  if (!info) return null;
  return (
    <div className="infoRepo">
      {info.length == 0 ? <p>lodding...</p> : ""}
      <div className="img">
        <img src={info.owner.avatar_url} alt="" />
      </div>
      <div className="info">
        <h1>
          <span>Repo Name :</span> {info.name}
        </h1>
        <h4>
          owner:
          <span
            className="nodId"
            onClick={() => navigate(`/users/user/${info.owner.id}`)}
          >
            {info.owner.login}
          </span>
        </h4>
        <a href={info.html_url} target="blanck">
          View on GitHub
        </a>
        <div className="cloneRebo">
          <input type="text" defaultValue={info.clone_url} disabled />
          <button
            style={{ border: copid ? "white 1px solid" : "none" }}
            onClick={() => chageContent()}
          >
            {!copid ? "clone" : "copied"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RepoInfo;
