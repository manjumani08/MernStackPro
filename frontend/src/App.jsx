import './App.css'
import Home from './Pages/Home'
import Signin from './Pages/Signin'
import Signup from './Pages/Signup'
import { Routes,Route } from 'react-router-dom'
import UserDetails from './Pages/UserDetails'
import Userlist from './Pages/Userlist'

function App() {
  return (
    <>
    <Routes>
      <Route  path='/' element={<Home/>}></Route>
      <Route  path='/signin' element={<Signin/>}></Route>
      <Route  path='/signup' element={<Signup/>}></Route>
     <Route  path='/userDetails' element={<UserDetails/>}></Route>
     <Route  path='/userList' element={<Userlist/>}></Route>
    </Routes>
    </>
  )
}

export default App
