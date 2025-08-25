import React, { useEffect, useState } from 'react'

function TimeDifferExample() {
    // it is used manages the side effects or life cycle of a component
    // syntax: useEffect(funtion,[])

    const [num, setNum] = useState(0)
    const [m, setM] = useState(100)

    useEffect(() => {
        console.log("rendered....");
        setTimeout(() => {
             setNum(num+1)
             setM(m-1)
        },1000)
       
        
},[num,m])
  return (
    <div>
        <button onClick={() => setNum(num+1)}>click</button>
        <button onClick={() => setM(m-1)}>dec</button>
      {num}---{m}
    </div>
  )
}

export default TimeDifferExample

// it is used manages the side effects or life cycle of a component
// syntax: useEffect(funtion,[])