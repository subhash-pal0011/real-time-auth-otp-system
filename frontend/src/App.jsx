import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './HOME/Home';
import Login from './LOGIN/Login';
import Signup from './SIGNUP/Signup';
import Verify from './VERIFYOTP/verificationMailOtp';
import VerificationForgetPasswordOtp from './VERIFYOTP/VerificationForgetPasswordOtp';
import ForgetPasswordOfOtp from './FORGETPASSWORD_OTP/ForgetPasswordOfOtp';
import ChangePassword from './FORGET_PASSWORD/ChangePassword';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/verifyOtp' element={<Verify />} />
        <Route path='/login' element={<Login />} />
        <Route path='/forgetPasswordOtp' element={<ForgetPasswordOfOtp />} />
        <Route path='/forgetPasswordOtpVerification' element={<VerificationForgetPasswordOtp />} />
        <Route path='/changePassword' element={<ChangePassword />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App
