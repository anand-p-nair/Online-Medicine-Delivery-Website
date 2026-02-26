import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../components/context/StoreContext'
import axios from 'axios'
import { assets } from '../../assets/assets'

const MyOrders = () => {
  const { url, token } = useContext(StoreContext)
  const [data, setData] = useState([])

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        url + "/api/order/userorders",
        {},
        { headers: { token } }
      )

      // ❌ hide cancelled orders
      const filteredOrders = (response.data.data || []).filter(
        order => order.status !== "Cancelled"
      )

      setData(filteredOrders)
    } catch (error) {
      console.log("Orders error:", error)
    }
  }

  const cancelOrder = async (orderId) => {
    const confirmCancel = window.confirm("Are you sure you want to cancel this order?")
    if (!confirmCancel) return

    try {
      const response = await axios.post(
        url + "/api/order/cancel",
        { orderId },
        { headers: { token } }
      )

      if (response.data.success) {
        // ❌ remove order instantly from UI
        setData(prev => prev.filter(order => order._id !== orderId))
      }
    } catch (error) {
      console.log("Cancel error:", error)
    }
  }

  useEffect(() => {
    if (token) {
      fetchOrders()
    }
  }, [token])

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>

      <div className="container">
        {data.map((order) => (
          <div key={order._id} className='my-orders-order'>
            <img src={assets.parcel_icon} alt="" />

            <p>
              {order.items.map((item, index) => (
                index === order.items.length - 1
                  ? `${item.name} x ${item.quantity}`
                  : `${item.name} x ${item.quantity}, `
              ))}
            </p>

            <p>₹{order.amount}</p>
            <p>Items: {order.items.length}</p>

            <p className="order-status">
              <span>&#x25cf;</span>
              <b>{order.status}</b>
            </p>

            {order.status !== "Delivered" && (
              <button
                className="order-cancel-btn"
                onClick={() => cancelOrder(order._id)}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyOrders
