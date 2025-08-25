import axios from 'axios';
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function DataTAbTask() {
     const[user,setUser]=useState()
     const [data, setData] = useState({
      categoryId:0,
      category:"",
      description:"",
      createdBy:1
     })
 function getUser(){
 axios.get('http://208.109.34.247:8012/Category/GetAllCategories')
 .then(res=>{
    console.log(res.data);
    
    setUser(res.data.categoryList)
    console.log(user);
    
 })}

 useEffect(getUser,[])

 const handleChange = (e) => {
  setData({...data, [e.target.name]:e.target.value})
  
 }
 

 const  handleSubmit = (e) => {
  e.preventDefault()
  
    
  
 
 }
 function handleDelete(id){
  let remarks = prompt("remraks")

  axios.post('http://208.109.34.247:8012/Category/RemoveCategory',{
    categoryId:id,
    removedRemarks:remarks,
    createdBy:1
  })
  .then(res=>{
 console.log(res.data);
 getUser()
 alert("deleted")
 

  })
 }

   function handleEdit(row) {
    let updatedName = prompt("Update category name", row.category,row.description);
    if (!updatedName || updatedName.trim() === "") {
      alert("Update cancelled or empty name");
      return;
    }

    axios.post('http://208.109.34.247:8012/Category/InsertCategory', {
      categoryId: row.categoryId,
      category: updatedName,
      description: updatedName ,
      createdBy: 1
    })
      .then(res => {
        alert("Category updated successfully");
        getUser(); // Refresh table
      })
      .catch(err => {
        console.error("Error updating category:", err);
        alert("Failed to update category");
      });
  }

 

 const columns=[
        {
            name:"categoryId",
            selector: row => row.categoryId,
             sortable:true
        },
        {
            name:"category",
            selector: row => row.category,
            
        },
        {
            name:"description",
            selector: row => row.description
        },
      
         {
            name:"createdBy",
            selector: row => row.createdBy
        },{
          name:'Delete',
          selector:row=><button onClick={()=>handleDelete(row.categoryId)}>Delete</button>
        },{
          name:'Edit',
          selector:row=><button onClick={()=>handleEdit(row)}>Edit</button>
        }

    ]
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text'  name='category' placeholder='category' value={data.category} onChange={handleChange}></input>
        <input type='text' name='description' placeholder='description' value={data.description} onChange={handleChange}></input>
        <button>submit</button>
      </form>
    <DataTable 
       columns={columns}
       data={user}
        highlightOnHover
  />
    </div>
  )
}

export default DataTAbTask
