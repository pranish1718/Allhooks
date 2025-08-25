import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function DataTableComp() {
    const [user, setUser] = useState()
    const customStyles = {
	rows: {
		style: {
			minHeight: '72px', // override the row height
		},
	},
	headCells: {
		style: {
			paddingLeft: '8px', // override the cell padding for head cells
			paddingRight: '8px',
            backgroundColor:"green",
            color:"white"
		},
	},
	cells: {
		style: {
			paddingLeft: '8px', // override the cell padding for data cells
			paddingRight: '8px',
		},
	},
};

    function getData(){
        axios.get("https://dummyjson.com/users")
        .then( res => {
          console.log(res.data.users);
          
            setUser(res.data.users)
        }
        )
    }

    useEffect(getData,[])

    const col = [
        {
            name:"ID",
            selector: row => row.id
        },
        {
            name:"name",
            selector: row => row.username,
            sortable:true
        },
        {
            name:"Gender",
            selector: row => row.gender
        },
        {
            name:"Email",
            selector: row => row.email
        }
    ]
  return (
    <div>
        <DataTable 
        columns={col}
        data={user}
        pagination
        paginationPerPage={5}
        paginationRowsPerPageOptions={[7,14,21]}
        highlightOnHover
        selectableRows
        selectableRowsHighlight
        customStyles={customStyles}
        

        />
      
    </div>
  )
}

export default DataTableComp
//npm i react-data-table-component