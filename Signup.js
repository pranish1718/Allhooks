import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


function Signup() {
const[formInpt,UseFormInt]=useState({})

  // let location=useLocation()
  function stge(e){
    
          UseFormInt({...formInpt,[e.target.name]:e.target.value})
         
  }
  let navi=useNavigate()
function handlestg(e){
  e.preventDefault()
  console.log(formInpt);
  localStorage.setItem('details',JSON.stringify(formInpt))
      

  navi('/LoStorage',{state:formInpt})
  


}


  return (
    <div>
  <form onSubmit={handlestg}>
    <label for="username">Username:</label><br></br>
    <input type="text" id="username"  onChange={stge} name="username" placeholder='enter you name' required></input><br></br>

    <label for="Email">Email:</label><br></br>
    <input type="email" id="email"  onChange={stge} name="email" placeholder='Email' required/><br></br>

    

    <label for="password">Password:</label><br></br>
    <input type="password" id="password"  onChange={stge} name="password" placeholder='password' required/><br></br>

    <label for="dob">Date of Birth:</label><br></br>
    <input type="date" id="dob"  onChange={stge} name="dob" placeholder='Date OF Birth' required/><br></br><br></br>

    <button type="submit">Sign Up</button>
  </form>
    </div>
  )
}

export default Signup
