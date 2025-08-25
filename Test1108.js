import React, { useState } from 'react'

function Test1108() {
    const [inpt,setInpt]=useState()
    const[result,setResult]=useState()
    function strval(e){
        setInpt(e.target.value)
    }

    function reve(){
        let num=Number(inpt)
       let rev=0
    while(num>0){
        rev=rev*10+(num%10)
        num=Math.floor(num/10)


console.log(rev);
console.log(num);


 setResult(rev);
    }

    }
  return (
    <div>
      <input type='text' onChange={strval}></input>
      <button onClick={reve}>CHangeToRev</button><br></br>
     <h1> {result}</h1>
    </div>
  )
}

export default Test1108
