import React, { useEffect, useState } from 'react'
import { getInfo } from '../services/getInfo';
import User from './users/user';
import Card from './Repo';

function Users() { 
  const url = `https://api.github.com/users`;
  const [users , setUsers] = useState([]); 
  const getdata = async () => {
    await getInfo(url).then((rep) => setUsers(rep));
  }
useEffect(() => {
    getdata()
}, []);
  console.log(users)
  return (
    <div>
      <div className="loding"> {users.length == 0 ? <p>loding</p> : ""}</div>
      <div className="repos">
        {users.map((user, index) => {
          return (
            <Card
              key={index}
              image={user.avatar_url}
              login={user.login}
              id={user.id}
              buttonContent="View User"
            />
          );
        })}
      </div>
    </div>
  );
}

export default Users