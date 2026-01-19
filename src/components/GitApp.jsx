import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './pages/Header'
import Repos from './pages/Repos'
import Search from './pages/Search'
import Profil from './pages/Profil'
import Login from './pages/Login'
import RepoInfo from './pages/CardInfo'
import Users from './pages/Users'
import UserInfo from './pages/users/userInfo'


function GitApp() { 

  return (
    <div className="container">
      <Header />
      <Routes>
        <Route index path="/" element={<Repos />} />
        <Route path="/reboinfo/:id" element={<RepoInfo />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/user/:id" element={<UserInfo/>} />
        <Route path="/search" element={<Search />} />
        <Route path="/login" element={<Profil />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default GitApp