import React from 'react'
import './Orders.css'
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import axios from 'axios';
import {assets} from "../../assets/assets"

const Orders = ({ url }) => {

  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    const response = await axios.get(url + "/api/order/list");
    if (response.data.success) {
      setOrders(response.data.data);
      console.log(response.data.data);
    } else {
      toast.error("Error")
    }
  }

  const statusHandler = async (event, orderId) => {
    const response = await axios.post(url+"/api/order/status",{
      orderId,
      status:event.target.value
    })
    if (response.data.success) {
      await fetchAllOrders();
    }
  }

  const deleteOrder = async (orderId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this order?");
    if (!confirmDelete) return;

    try {
      const response = await axios.delete(url + "/api/order/delete/" + orderId);
      if (response.data.success) {
        toast.success("Order deleted");
        fetchAllOrders();
      } else {
        toast.error("Failed to delete order");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [])

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order, index)=>(
          <div key={index} className='order-item'>
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className='order-item-medicine'>
                {order.items.map((item, index)=>{
                  if (index === order.items.length-1) {
                    return item.name + "X" + item.quantity
                  }else{
                    return item.name + "X" + item.quantity + ","
                  }
                })}
              </p>
              <p className="order-item-name">{order.address.firstName + " " + order.address.lastName}</p>
              <div className="order-item-address">
                <p>{order.address.street+ ","}</p>
                <p>{order.address.city+ "," +order.address.state+ "," +order.address.country+ "," +order.address.zipcode}</p>
              </div>
              <p className="order-item-phone">{order.address.phone}</p>
            </div>
            <p>Items : {order.items.length}</p>
            <p>₹{order.amount}</p>

            <div className="order-actions">
              <select onChange={(event)=>statusHandler(event,order._id)} value={order.status}>
                <option value="Medicine Processing">Medicine Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>

              <button
                className="order-delete-btn"
                onClick={() => deleteOrder(order._id)}
              >
                Cancel
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
