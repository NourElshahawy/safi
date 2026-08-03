// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/customer/Home";
import Login from "./pages/auth/Login";
import RegisterIndividual from "./pages/auth/RegisterIndividual";
import OtpVerify from "./pages/auth/OtpVerify";
import MerchantTypeSelect from "./pages/auth/MerchantTypeSelect";
import RegisterMerchant from "./pages/auth/RegisterMerchant";
import Dashboard from "./pages/merchant/Dashboard";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterIndividual />} />
      <Route path="/merchant/register/:type" element={<RegisterMerchant />} />
      <Route path="/merchant/register" element={<MerchantTypeSelect />} />
      <Route path="/merchant/dashboard" element={<Dashboard />} />
      <Route path="/otp-verify" element={<OtpVerify />} />
    </Routes>
  );
}

export default App;
