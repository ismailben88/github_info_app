import React from 'react'
import { useNavigate } from 'react-router-dom';


function Card({ image, name,login,id,buttonContent ,type,idUser}) {
  // console.log(id);
  const navigate   = useNavigate(); 
    return (
      <div className="repo">
        <img src={image} alt="" />
        <h3>{name}</h3>
        <h5>
          {type == "repo" ? "by :" : ""}
          <span
            onClick={() =>
              navigate(`/users/user/${idUser}`)
            }
          >
            {login}
          </span>
        </h5>
        <button
          onClick={() =>
            navigate(type == "repo" ? `/reboinfo/${id}` : `/users/user/${id}`)
          }
        >
          {buttonContent}
        </button>
      </div>
    );
}

export default Card