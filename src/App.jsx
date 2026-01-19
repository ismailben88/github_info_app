import React from 'react'
import GitApp from './components/GitApp'
import { BrowserRouter } from 'react-router-dom'

export default function App() {
  return ( 
    <BrowserRouter>
   <GitApp/>
    </BrowserRouter>
  )
}
