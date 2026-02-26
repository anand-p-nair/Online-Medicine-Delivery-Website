import React, { useContext } from 'react'
import './MedicineDisplay.css'
import { StoreContext } from '../context/StoreContext.jsx'
import MedicineItem from '../MedicineItem/MedicineItem.jsx'

const MedicineDisplay = ({ category }) => {

  const { medicine_list } = useContext(StoreContext)

  return (
    <div className='medicine-display' id='medicine-display'>
      <h2>Top Medicine From, The Trusted Farmacy</h2>

      <div className="medicine-display-list">
        {Array.isArray(medicine_list) && medicine_list.map((item) => {
          if (category === "All" || category === item.category) {
            return (
              <MedicineItem
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            )
          }
          return null
        })}
      </div>
    </div>
  )
}

export default MedicineDisplay
