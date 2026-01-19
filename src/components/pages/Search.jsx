import React, {  useState } from 'react'
import { getInfo } from '../services/getInfo';
import { useNavigate } from 'react-router-dom';
function Search() { 
  const [name, setName] = useState('');  
  let url;
  const navigate =useNavigate() ;  
  if (name) {
     url = `https://api.github.com/users/${name}`
  }; 

  
    const getdata = async () => {
      await getInfo(url).then((rep) =>navigate(`/users/user/${rep.id}`));
    };

  return (
    <div className="search">
      <div className="search-card">
        <h1>Search User</h1>
        <div className="search-input">
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Github Surname"
          />
          <button
            onClick={getdata}>
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

export default Search