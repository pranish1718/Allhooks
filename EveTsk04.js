import React from 'react'

function EveTsk04() {
    const students = [
  { name: "Akash", marks: 87 },
  { name: "Meena", marks: 92 },
  { name: "Rahul", marks: 76 },
  { name: "Priya", marks: 95 },
  { name: "Vikram", marks: 63 },
  { name: "Sneha", marks: 89 },
  { name: "Karan", marks: 54 },
  { name: "Divya", marks: 99 },
  { name: "Sanjay", marks: 81 },
  { name: "Anita", marks: 70 }
];
const topScore=students.filter((v)=>v.marks>90)
let strjson=JSON.stringify(topScore)
const uppercase=topScore.map((v)=>({
    ...v,name:v.name.toUpperCase()
}))
let strjson1=JSON.stringify(uppercase)
const sorted=[uppercase].sort((a,b)=>b.marks-a.marks)
let strjson2=JSON.stringify(sorted)
let totamarks=students.reduce((acc,curr)=>acc+curr.marks,0)
let avg=(totamarks/students.length).toFixed(2)
  return (
    <div>
      <h1>above 90:{strjson}</h1>
      <h2>{strjson1}</h2>
      <h3>Avg:{avg}</h3>
    </div>
  )
}

export default EveTsk04
