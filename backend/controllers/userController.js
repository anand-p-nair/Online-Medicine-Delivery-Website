// ======================= IMPORTS =======================
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import nodemailer from "nodemailer";
import 'dotenv/config';

// ======================= JWT TOKEN =======================
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secretKey");
};

// ======================= EMAIL CONFIG =======================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ======================= OTP GENERATOR =======================
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// ======================= LOGIN USER =======================
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      // Return specific error message for invalid email
      return res.json({ success: false, message: "Enter a Valid Email Id" });
    }

    if (!user.isVerified) {
      return res.json({ success: false, message: "Please verify your email first" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      // Return specific error message for invalid password
      return res.json({ success: false, message: "Enter a Valid Password" });
    }

    const token = createToken(user._id);
    res.json({ success: true, token });

  } catch (error) {
    console.log("LOGIN ERROR:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// ======================= REGISTER USER =======================
const registerUser = async (req, res) => {
  const { name, password, email } = req.body;

  try {
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Please enter a valid email" });
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "Please enter a strong password" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const otp = generateOTP();

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
      otp,
      otpExpiry: Date.now() + 5 * 60 * 1000, // 5 minutes
      isVerified: false,
    });

    const user = await newUser.save();

    // Send OTP email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
    });

    const token = createToken(user._id);
    res.json({ success: true, token, message: "OTP sent to your email" });

  } catch (error) {
    console.log("REGISTER ERROR:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// ======================= VERIFY OTP =======================
const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    if (user.isVerified) {
      return res.json({ success: false, message: "User already verified" });
    }

    if (user.otp !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    if (user.otpExpiry < Date.now()) {
      return res.json({ success: false, message: "OTP expired" });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    res.json({ success: true, message: "Email verified successfully" });

  } catch (error) {
    console.log("VERIFY OTP ERROR:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// ======================= RESEND OTP =======================
const resendOTP = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    if (user.isVerified) {
      return res.json({ success: false, message: "User already verified" });
    }

    const otp = generateOTP();

    user.otp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000;

    await user.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Resend OTP",
      text: `Your new OTP is ${otp}. It is valid for 5 minutes.`,
    });

    res.json({ success: true, message: "OTP resent successfully" });

  } catch (error) {
    console.log("RESEND OTP ERROR:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// ======================= EXPORTS =======================
export { loginUser, registerUser, verifyOTP, resendOTP };
