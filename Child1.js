import React, { useContext } from 'react'
import { datatrans } from './UseCoonPare'


function Child1() {
    let {isDark}=useContext(datatrans)
  return (
    <div>
     <p>using context to navigate to other page </p>
      {isDark}
     
    </div>
  )
}

export default Child1
