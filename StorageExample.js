import React from 'react'
// import Cookies from 'js-cookie'

function Storages() {

    function handleStorages(){
        localStorage.setItem("name","pranish")
        sessionStorage.setItem("name","pranish")
        localStorage.setItem("age",20)
        localStorage.setItem("mail","pranish@gmail.com")

    }
    // function handlecookie(){
    //     Cookies.set("name","lohith",{expires:10})

    // }

  return (
    <div>
      <button onClick={handleStorages}>click</button>
      {localStorage.getItem("name")}
      <button onClick={() => localStorage.removeItem("name")}>remove</button>
      <button onClick={() => localStorage.clear()}>clear</button>
      {/* <button onClick={handlecookie}>accept</button> */}
    </div>
  )
}

export default Storages
