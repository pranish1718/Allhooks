import React, { useState } from 'react'

function Mrngtest() {
    const[pass,Usepass]=useState()
    const[err,USerr]=useState()
    function valstr(e){
        Usepass(e.target.value)
    }
    function checkpass(){
         let pattern=/([A-Z]+[a-z]+[~,!,@,#,$,%,^,&,*]+[0-9]+)/
         let checked=pattern.test(pass)
         if(pass.length>8 && checked===true){
               USerr('sucess')
               
         }else{
              USerr('must be strong')
              
         }
    }

  return (
    <div>
      <label for="password">Password:</label><br></br>
    <input type="text" id="password"  onChange={valstr} name="password" placeholder='password' required/><br></br>
    <button onClick={checkpass}>check</button>
    {err &&<div>{err}</div>} 
    </div>
  )
}

export default Mrngtest
