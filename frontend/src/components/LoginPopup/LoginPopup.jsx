import React, { useState, useContext } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../context/StoreContext'
import axios from "axios"
import { useNavigate } from "react-router-dom"

const LoginPopup = ({ setShowLogin }) => {

  const { url, setToken } = useContext(StoreContext)
  const navigate = useNavigate()

  const [currState, setCurrState] = useState("Login")
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const [errors, setErrors] = useState({})
  const [showOtpPopup, setShowOtpPopup] = useState(false)
  const [otp, setOtp] = useState("")
  const [message, setMessage] = useState("")

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData(data => ({ ...data, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: "" }))
    setMessage("")
  }

  const validate = () => {
    let tempErrors = {}

    if (currState === "Sign Up" && !data.name.trim()) {
      tempErrors.name = "Name is required"
    }

    if (!data.email.trim() || !/^\S+@\S+\.\S+$/.test(data.email)) {
      tempErrors.email = "Enter a valid email"
    }

    if (!data.password.trim() || data.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters"
    }

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const onLogin = async (event) => {
    event.preventDefault()

    if (!validate()) return

    try {
      let newUrl = url

      if (currState === "Login") {
        newUrl += "/api/user/login"
        const response = await axios.post(newUrl, data)

        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem("token", response.data.token)
          setShowLogin(false)
          navigate("/")
        } else {
          setMessage(response.data.message || "Login failed")
        }

      } else {
        newUrl += "/api/user/register"
        const response = await axios.post(newUrl, data)

        if (response.data.success) {
          setShowOtpPopup(true)
          setMessage("OTP sent to your email")
        } else {
          setMessage(response.data.message || "Signup failed")
        }
      }
    } catch (error) {
      setMessage("Server error")
    }
  }

  const verifyOtp = async () => {
    try {
      const response = await axios.post(
        url + "/api/user/verify-otp",
        { email: data.email, otp }
      )

      if (response.data.success) {
        setShowOtpPopup(false)
        setCurrState("Login")
        setMessage("Account verified successfully")
      } else {
        setMessage(response.data.message || "Invalid OTP")
      }
    } catch (error) {
      setMessage("OTP verification failed")
    }
  }

  const resendOtp = async () => {
    try {
      const response = await axios.post(
        url + "/api/user/resend-otp",
        { email: data.email }
      )

      if (response.data.success) {
        setMessage("New OTP sent to your email")
      } else {
        setMessage(response.data.message || "Failed to resend OTP")
      }
    } catch (error) {
      setMessage("Error resending OTP")
    }
  }

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>

        <div className="login-popup-inputs">

          {currState === "Sign Up" && (
            <>
              <input
                name='name'
                value={data.name}
                onChange={onChangeHandler}
                type="text"
                placeholder="Your name"
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </>
          )}

          <input
            name='email'
            value={data.email}
            onChange={onChangeHandler}
            type="email"
            placeholder="Your email"
          />
          {errors.email && <p className="error-text">{errors.email}</p>}

          <input
            name='password'
            value={data.password}
            onChange={onChangeHandler}
            type="password"
            placeholder="Password"
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        {message && <p className="error-text">{message}</p>}

        <button type='submit'>
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By Continuing, I agree to the terms of use & privacy policy.</p>
        </div>

        {currState === "Login" ? (
          <p>Create a new Account ? <span onClick={() => setCurrState("Sign Up")}>Click here</span></p>
        ) : (
          <p>Already have an Account ? <span onClick={() => setCurrState("Login")}>Login here</span></p>
        )}

        {showOtpPopup && (
          <div className="otp-popup">
            <div className="otp-popup-box">
              <h3>Enter OTP</h3>

              <div className="otp-box-container">
                {Array(6).fill("").map((_, index) => (
                  <input
                    key={index}
                    type="password"
                    maxLength="1"
                    className="otp-box"
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/, "");
                      const newOtp = otp.split("");
                      newOtp[index] = val;
                      setOtp(newOtp.join(""));
                      if (val && e.target.nextSibling) {
                        e.target.nextSibling.focus();
                      }
                    }}
                  />
                ))}
              </div>

              <div className="otp-actions">
                <button className="verify-otp-btn" type="button" onClick={verifyOtp}>Verify OTP</button>
                <button className="resend-otp-btn" type="button" onClick={resendOtp}>Resend OTP</button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}

export default LoginPopup
