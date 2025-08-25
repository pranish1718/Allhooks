import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
function LoStorage() {
// let location=useLocation()
// let checklo=location.state||''
const[validF,UseValid]=useState()

function FormCheck(e){
UseValid({...validF,[e.target.name]:e.target.value})
}

function validCheck(e){
   e.preventDefault()
   let mailcheck=JSON.parse(localStorage.getItem("details"))
   
   if(mailcheck.email===validF.mailid && mailcheck.password===validF.pass){
    alert('login successsfully');
    
   }else{
    alert('check email or passs');
    
   }
   
  }

  return (
    <div>
        <form onSubmit={validCheck}>
      
       <input type='mail' placeholder='Email' onChange={FormCheck} name='mailid'></input><br></br>
       <input type='password' placeholder='password' onChange={FormCheck} name='pass'></input><br></br>
       <button>login</button>
          {/* {checklo.email} */}
          
       </form>
    </div>
  )
}

export default LoStorage
