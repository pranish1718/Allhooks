import React, { useEffect, useState } from 'react'

function TmerPro() {


  const [differ, setDiffer] = useState()
    function calculateDiff(){
     let today=new Date()
     let f_date = new Date("2025-08-06")
     let diff = f_date-today
     console.log(diff);
     setDiffer(diff)
    }
     

    useEffect(() => {
      // console.log(differ);
      const hours =  Math.floor(differ/(60*60*1000))
   const mins = Math.floor((differ%(1000*60*60))/(1000*60))
   const secs = Math.floor((differ%(1000*60))/1000)
   console.log(hours,mins,secs);
   
      
      if(differ>0){
        
        setTimeout(() => {
          setDiffer((prev) => prev-1)
        },1000)
      }
    },[differ])
     
   
   const hours =  Math.floor(differ/(60*60*1000))
   const mins = Math.floor((differ%(1000*60*60))/(1000*60))
   const secs = Math.floor((differ%(1000*60))/1000)
   

console.log("render");



  return (
    <div>

        <button onClick={calculateDiff}>start</button>
     {/* {secd}:{Min}:{Sec} */}
      {differ} --- {hours}:{mins}:{secs}
    </div>
  )
}

export default TmerPro
