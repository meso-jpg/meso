import {BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react';
import Accounts from './Accounts.jsx'
import Transact from './Transact.jsx'

function App() {
  const [account, setAccount] = useState([])

  useEffect(()=>{
    fetch('http://localhost:7070/details')
    .then(res => res.json())
    .then(data => setAccount(data))
    .catch(err => console.log(err))
  }, [])

  return (
    
  <BrowserRouter>

  <Routes>
    <Route path='/' element={<Accounts />} />
    <Route path='/transact' element={<Transact account={account} />} />
  </Routes>

  </BrowserRouter>
 );

}

 export default App;
