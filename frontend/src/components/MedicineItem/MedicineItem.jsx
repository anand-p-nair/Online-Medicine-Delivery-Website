import React, { useContext } from 'react'
import './MedicineItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../context/StoreContext'

const MedicineItem = ({ id, name, price, description, image }) => {

  const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext)

  const itemCount = cartItems?.[id] || 0   // ✅ FIXED LINE

  return (
    <div className='medicine-item'>
      <div className="medicine-item-img-container">
        <img
          className='medicine-item-image'
          src={image ? url + "/images/" + image : ""}
          alt={name}
        />

        {!itemCount ? (
          <img
            className='add'
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="add"
          />
        ) : (
          <div className='medicine-item-counter'>
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="" />
            <p>{itemCount}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="" />
          </div>
        )}
      </div>

      <div className="medicine-item-info">
        <div className="medicine-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" />
        </div>

        <p className="medicine-item-desc">{description}</p>
        <p className="medicine-item-price">₹{price}</p>
      </div>
    </div>
  )
}

export default MedicineItem
