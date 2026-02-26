import React, { useEffect, useState } from 'react'
import './List.css'
import axios from "axios"
import { toast } from "react-toastify"

const List = ({ url }) => {

  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/medicine/list`)
      if (response.data.success) {
        setList(response.data.medicines)
      } else {
        toast.error("Error fetching list")
      }
    } catch (error) {
      toast.error("Server error")
    }
  }

  const removeMedicine = async (medicineId) => {
    const response = await axios.post(`${url}/api/medicine/remove`, { id: medicineId })
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message)
    } else {
      toast.error("Error")
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className='list add flex-col'>
      <p>All Medicines List</p>

      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>

        {list.map((item, index) => (
          <div key={index} className="list-table-format">
            <img src={`${url}/images/${item.image}`} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>₹{item.price}</p>
            <p onClick={() => removeMedicine(item._id)} className="cursor">X</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default List
