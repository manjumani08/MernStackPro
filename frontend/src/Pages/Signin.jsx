import React, { useState } from 'react'
import '../css/Signin.css'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../API/axiosInstance';

function Signin() {

  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
   const [error , setError] = useState("");
  const navigator = useNavigate();

 const handleSignin = async (e) => {
    e.preventDefault();
    try{
      const response = await axiosInstance.post('/signin' ,{email,password});
      console.log(response);
      
      sessionStorage.setItem("accesstoken" , response?.data?.accesstoken);
      //setSuccess("Login Succesfully")
      navigator('/' , {replace : true })
    }catch(err) {
      setError(err.response.data || err.message );
      setEmail('');
      setPassword('');
    }
  }
  return (
   <>
     <div className="bg-img">
     {error  && <h1> {error} </h1>}
    <form className='mainForm' onSubmit={handleSignin}>
        <input className='input-box' type='text' placeholder='Enter Your Email Id' onChange={(e)=> {setEmail(e.target.value)}}></input>
        <input className='input-box' type='password' placeholder='Enter Your Password' onChange={(e)=> {setPassword(e.target.value)}}></input>
        <button className='btn'>Login</button>
    </form>
    </div>
   </>
  )
}

export default Signin