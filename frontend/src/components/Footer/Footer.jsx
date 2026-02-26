import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className = 'footer' id = 'footer'>
        <div className = 'footer-content'>
            <div className = 'footer-content-left'>
                <img src = {assets.logo} alt = ""/>
                <p>GARDIAN is a React-based web application designed for browsing and managing medicines online, 
                   allowing users to view medicine details and add or remove items from a cart in real time. 
                   The project uses the React Context API for centralized state management, ensuring smooth 
                   and efficient cart updates across the application, with a focus on a clean user interface 
                   and scalable frontend structure suitable for healthcare-related systems.</p>
                <div className = 'footer-social-icons'>
                    <img src = {assets.facebook_icon} alt = ""/>
                    <img src = {assets.twitter_icon} alt = ""/>
                    <img src = {assets.linkedIn_icon} alt = ""/>
                </div>
            </div>
            <div className = 'footer-content-center'>
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About - Us</li>
                    <li>Delivery</li>
                    <li>Privary Policy</li>
                </ul>
            </div>
            <div className = 'footer-content-right'>
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 8513697412</li>
                    <li>Gardian@gmail.com</li>
                </ul>
            </div>
        </div>  
        <hr/>  
        <p className="footer-copywrite">Copyright 2035 Guardian.com - All Right Reserved</p>  
    </div>
  )
}

export default Footer
