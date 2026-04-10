import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import LandingPage from "./Components/LandingPage";
import TrackingPage from "./Components/TrackingPage";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ManagerProfile from "./pages/ManagerProfile";
import DriverProfile from "./pages/DriverProfile";
import DeliveryHistoryCard from "./pages/DeliveryHistoryCard";
import PaymentSuccess from "./pages/PaymentSuccess"; // Correct

function App() {
  const role = localStorage.getItem("role"); // "manager" or "driver"

  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/tracking" element={<TrackingPage />} />

        {/* Payment Success Page Route */}
        <Route path="/payment-success" element={<PaymentSuccess orderId="ORD123456" trackingId="TRK987654" />} />

        {/* Manager Dashboard route */}
        <Route path="/mandash" element={<ManagerProfile />} />

        {/* Optional: Standalone view for Delivery History Card */}
        <Route
          path="/delivery"
          element={
            <DeliveryHistoryCard
              id="ORD1001"
              from="123 Maple Ave, New York"
              to="789 Oak St, Boston"
              rating={4}
            />
          }
        />

        {/* Role-based profile route */}
        <Route
          path="/profile"
          element={role === "manager" ? <ManagerProfile /> : <DriverProfile />}
        />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
