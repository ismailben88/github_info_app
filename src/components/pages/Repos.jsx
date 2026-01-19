import React, { useEffect, useState } from "react";
import { GetRepo } from "../services/getRepo";
import Repo from "./Repo";
import Card from "./Repo";

function Repos() {
  const [Repos, setRepos] = useState([]); 
  // console.log(Repos);
  const getdata = async () => {
    await GetRepo().then((rep) => setRepos(rep));
  }; 

  // console.log(Repos);
  // console.log(error);
  useEffect(() => {
    getdata();
  },[]);
    return (
      <div>
            <div className="loding"> {Repos.length == 0 ? <p>loding</p> : ""}</div> 
            <div className="repos">
          {
            Repos.map((repo, index) => {
              return (
                <Card
                  key={index}
                  image={repo.owner.avatar_url}
                  name={repo.name}
                  login={repo.owner.login}
                  id={repo.id}
                  idUser={repo.owner.id}
                  type="repo"
                  buttonContent="View Repo"
                />
              );
            })
    }
                
            </div>
      </div>
    );
}

export default Repos;
