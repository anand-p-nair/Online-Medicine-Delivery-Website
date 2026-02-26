import React, { useContext, useEffect, useState, useRef } from "react";
import "./Verify.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { StoreContext } from "../../components/context/StoreContext";
import axios from "axios";

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const { url, token } = useContext(StoreContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState(Array(6).fill(""));
  const [message, setMessage] = useState("");

  const inputsRef = useRef([]);

  const otp = otpDigits.join("");

  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otpDigits];
    newOtp[index] = value;
    setOtpDigits(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (e, index) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const verifyPayment = async () => {
    try {
      const response = await axios.get(
        `${url}/api/order/verify`,
        { params: { success, orderId }, headers: { token } }
      );
      response.data.success ? navigate("/myorders") : navigate("/");
    } catch {
      navigate("/");
    }
  };

  const verifyOTP = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${url}/api/users/verify-otp`, {
        email,
        otp,
      });

      if (res.data.success) {
        setMessage("Email verified successfully!");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setMessage(res.data.message);
      }
    } catch {
      setMessage("Server error");
    }
  };

  const resendOTP = async () => {
    try {
      const res = await axios.post(`${url}/api/users/resend-otp`, { email });
      setMessage(
        res.data.success
          ? "New OTP sent to your email"
          : res.data.message
      );
    } catch {
      setMessage("Server error");
    }
  };

  useEffect(() => {
    if (success && orderId) verifyPayment();
  }, [success, orderId]);

  if (success && orderId) {
    return (
      <div className="verify">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="verify">
      <form onSubmit={verifyOTP}>
        <h2>Enter OTP</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="otp-box-container">
          {otpDigits.map((digit, index) => (
            <input
              key={index}
              type="password"
              maxLength="1"
              className="otp-box"
              value={digit}
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleBackspace(e, index)}
            />
          ))}
        </div>

        {/* ACTION BUTTONS */}
        <div className="otp-actions">
          <button
            type="submit"
            className="action-btn"
            disabled={otp.length !== 6}
          >
            Verify OTP
          </button>

          <button
            type="button"
            className="action-btn"
            onClick={resendOTP}
          >
            Resend OTP
          </button>
        </div>

        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
};

export default Verify;
