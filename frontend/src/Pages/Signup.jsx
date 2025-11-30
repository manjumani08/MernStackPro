import React, { useState } from 'react'
import '../css/Signin.css'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../API/axiosInstance';

function Signup() {

  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigator = useNavigate();

 const handleSignin = async (e) => {
    e.preventDefault();
    console.log('hello');
    console.log(email, password);

    try{
      const response = await axiosInstance.post('/signup' ,{email,password});
      sessionStorage.setItem("accesstoken" , response.data.accesstoken);
      navigator('/signin')
    }catch(err) {
      console.log(err.message)
    }
  }
  return (
   <>
     <div className="bg-img">
    <form className='mainForm' onSubmit={handleSignin}>
        <input className='input-box' type='text' placeholder='Enter Your Email Id' onChange={(e)=> {setEmail(e.target.value)}}></input>
        <input className='input-box' type='password' placeholder='Enter Your Password' onChange={(e)=> {setPassword(e.target.value)}}></input>
        <button className='btn'>Login</button>
    </form>
    </div>
   </>
  )
}

export default Signup