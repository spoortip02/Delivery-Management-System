

import React from "react";

const PaymentSuccess = ({ orderId, trackingId }) => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎉 Payment Successful!</h1>
      <p style={styles.subtitle}>Thank you for your order. Your payment has been successfully processed.</p>

      <div style={styles.detailsBox}>
        <h3 style={styles.detailsTitle}>Order Details</h3>
        <p><strong>Order ID:</strong> {orderId}</p>
        <p><strong>Tracking ID:</strong> {trackingId}</p>
      </div>

      <button style={styles.button}>
        Track Your Order
      </button>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "50px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "32px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "30px",
    color: "#555",
  },
  detailsBox: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    display: "inline-block",
    marginBottom: "30px",
    backgroundColor: "#f9f9f9",
  },
  detailsTitle: {
    marginBottom: "15px",
  },
  button: {
    padding: "12px 24px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
  }
};

export default PaymentSuccess;
