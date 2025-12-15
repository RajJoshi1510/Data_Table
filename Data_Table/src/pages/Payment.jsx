function Payment() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>💳 Secure Payment</h1>
      <p>Complete your purchase safely</p>

      <button
        style={{
          padding: "14px 25px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Pay Now
      </button>
    </div>
  );
}

export default Payment;
