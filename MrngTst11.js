import React, { useState } from 'react'

function MrngTst11() {

    const[initial,setInitial]=useState()
    const[arr,setArr]=useState([])
    const[shoeIni,setshow]=useState()
    function storeToArray(){
        let splarr=initial.split(' ')
        setArr(prev=> [...prev,...splarr])
    }
    console.log(arr);
    
    function strInitial(e)
    {
       
        setInitial(e.target.value)
       
    }
    function getinit(){
        let pattern=/.[a-zA-Z]{0}/
        let check=pattern.exec(initial)
        setshow(check)
    }
    console.log(initial);
    console.log(shoeIni);
    
    
  return (
    <div>
      <input type='text' onChange={strInitial}></input>
      <button onClick={storeToArray}>Enter</button>
      <button onClick={getinit}>GET INITIAL</button><br></br>

 <p>{arr && arr.map(i=>i)}</p>

    </div>
  )
}

export default MrngTst11
