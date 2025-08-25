import React, { createContext, useContext } from 'react'
import { datatrans } from './UseCoonPare'
export const langProvider=createContext()
function Child3() {
    let {isDark}=useContext(datatrans)
const translations = {
  en: {
    greeting: "Hello",
    welcome: "Welcome to the app",
  },
  ta: {
    greeting: "வணக்கம்",
    welcome: "앱த்திற்கு வரவேற்கிறோம்",
  },
  hi: {
    greeting: "नमस्ते",
    welcome: "ऐप में आपका स्वागत है",
  },
}
let js=JSON.parse(translations)


  return (
    <langProvider.Provider>
      <div>
        {js}
        <select>
           <option>english</option>
           <option>Tamil</option>
           <option>hindi</option>
        </select>
        {isDark}
   </div>
    </langProvider.Provider>
    
  )
}

export default Child3
