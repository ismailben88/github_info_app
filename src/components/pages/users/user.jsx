import React from 'react'
import { useNavigate } from 'react-router-dom'


function User({image,login,id}) {

    const navigate = useNavigate();
    return (
    <div className="repo">
      <img src={image} alt="" />
            <h2>{login}</h2>

        <button
        onClick={()=>navigate(`/users/user/${id}`)}>View User</button>
    </div>
  )
}

export default User