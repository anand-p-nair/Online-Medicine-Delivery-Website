import React, { useState, useContext } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar/Navbar';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Home from './pages/Home/Home';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import Verify from './pages/Verify/Verify';
import MyOrders from './pages/MyOrders/MyOrders';
import { StoreContext } from './components/context/StoreContext';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const { token } = useContext(StoreContext);

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}

      <div className="app">
        <Navbar setShowLogin={setShowLogin} />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/cart"
            element={token ? <Cart /> : <Navigate to="/" />}
          />

          <Route
            path="/place-order"
            element={token ? <PlaceOrder /> : <Navigate to="/" />}
          />

          <Route path="/verify/*" element={<Verify />} />

          <Route
            path="/myorders"
            element={token ? <MyOrders /> : <Navigate to="/" />}
          />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
