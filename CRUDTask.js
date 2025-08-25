import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function CRUDTask() {
  const[book,setBook]=useState()
  const[addBook,setAddBook]=useState({
            title: "",  
              author: "",
	    genre: ""
      })
    const [isEdit, setIsEdit] = useState(false)
  function getApi(){
    axios.get('http://92.205.109.210:8051/library/getall')
    .then(res=>{
      console.log(res.data)
         setBook(res.data.data)
    }

    )
  }
  useEffect(getApi,[])
  function handleChange(e){
      setAddBook({...addBook,[e.target.name]:e.target.value})
  }
  function submitpannu(e){
    e.preventDefault()
    if(isEdit){
      console.log(addBook);
      
         axios.post(`http://92.205.109.210:8051/library/update/${addBook.bookId}`,addBook)
   .then(res=>
    {
      getApi()
      setAddBook({
            title: "",  
              author: "",
	    genre: ""

      })
    }
    )
    }
    else{

    if(!(addBook.author==="" || addBook.genre==="" || addBook.title==="")){

    axios.post('http://92.205.109.210:8051/library/create',addBook)
    .then(res=>
    {
      getApi()
      setAddBook({
            title: "",  
              author: "",
	    genre: ""

      })
    }
    )}
    else{
      alert('fill the details')
    }
  }
  }

  function handleDelete(id){
    console.log(id);
    let r = prompt("enter remarks")
    console.log(r);
    
    axios.post(`http://92.205.109.210:8051/library/delete/${id}`)
  }
  function handeledit(row){
    setAddBook({...row})
    setIsEdit(true)

  //   e.preventDefault()
 
    
  
  }
  const col=[
    {
      name:'bookId',
      selector:row=>row.bookId
    },
       {
      name:'title',
      selector:row=>row.title
    },
       {
      name:'author',
      selector:row=>row.author
    },
       {
      name:'genre',
      selector:row=>row.genre
    },
       {
      name:'availabilityStatus',
      selector:row=>row.availabilityStatus
    },  
    {
      name:'Edit',
      selector:row=><button onClick={()=>handleDelete(row.bookId)}>delete</button>
    },
     {
      name:'Delete',
      selector:row=><button onClick={()=>handeledit(row)} >edit</button>
    }
  ]
  return (
    <div>
      <form onSubmit={submitpannu}>
      <input type='text'  name='title' value={addBook.title} onChange={handleChange} placeholder='title'></input>
        <input type='text' name='author' value={addBook.author} onChange={handleChange} placeholder='author'></input>
        <input type='text' name='genre' value={addBook.genre} onChange={handleChange} placeholder='genre'></input>    
         <button>Submit</button>
       </form>
       <DataTable
       
       columns={col}
       data={book}
       />
    </div>
  )
}

export default CRUDTask

