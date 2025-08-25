import React from 'react'

function Evetsk0402() {

    const emailList = [
  "john.doe@gmail.com",
  "JANE.SMITH@yahoo.com",
  "  alice@outlook.com ",
  "bob_the_builder@protonmail.com",
  "charlie123GMAIL.COM",
  "emma.watson@gmail.com",
  "test.user@YAHOO.COM ",
  "mike@icloudcom",
  " nina99@zoho.com",
  "user@example.com "
];


const trimemail = emailList.map(email => email.trim().toLowerCase());
let setpattern=/^[a-z0-9~_!#&\.]+@[a-z]+\.[a-z]{2,6}$/i
let matchPat=trimemail.filter(mail =>setpattern.test(mail))
let strmail=JSON.stringify(matchPat)

  return (
    <div>
      {strmail}
    </div>
  )
}

export default Evetsk0402
