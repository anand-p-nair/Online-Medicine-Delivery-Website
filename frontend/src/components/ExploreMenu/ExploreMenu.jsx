import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({category, setCategory}) => {
  return (
    <div className = 'explore-menu' id = 'explore-menu'>
      <h1>Explore Our Menu</h1>
      <p className = 'explore-menu-text'>Explore Our Menu to find a wide range of trusted medicines and healthcare products. 
        From prescription drugs to wellness essentials, we provide safe, quality products to 
        support your health needs with ease and convenience.</p>
        <div className="className explore-menu-list">
            {menu_list.map((item, index) => {
                return (
                    <div onClick = {() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)} key = {index} className="className explore-menu-list-item">
                        <img className = {category === item.menu_name ? "active" : " "} src = {item.menu_image} alt = ""/>
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr/>
    </div>
  )
}

export default ExploreMenu
