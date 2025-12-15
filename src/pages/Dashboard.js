import React from "react";

const COLORS = { 
  textGray: "#666666", 
  teal: "#3c8398", 
  green: "#22c55e",
  blue: "#4052b5",
  pink: "#e91e63",
  border: "#e0e0e0"
};

export default function Dashboard() {
  return (
    <div style={{ padding: "40px 10%" }}>
      {/* Welcome Card */}
      <div style={{ background: "#f0f4ff", padding: "40px", borderRadius: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <div>
          <h1 style={{ fontSize: "32px", margin: "0 0 10px 0" }}>Welcome Back, AR One Vendor!</h1>
          <p style={{ color: COLORS.textGray }}>Track your sales, manage orders, and grow your crafts business.</p>
          <button style={{ marginTop: "20px", padding: "10px 20px", borderRadius: "8px", border: "1px solid #ddd", background: "white" }}>Manage Products</button>
        </div>
        <div style={{ width: "220px", height: "140px", background: "#cbd5e1", borderRadius: "12px" }}></div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "30px" }}>
        {[["Total Revenue", "$45,231.89"], ["Orders Fulfilled", "2,350"], ["Avg. Order Value", "$19.25"], ["Active Listings", "1,204"]].map(([t, v], i) => (
          <div key={i} style={{ background: "white", padding: "20px", borderRadius: "16px" }}>
            <p style={{ color: COLORS.textGray, fontSize: "14px" }}>{t}</p>
            <h2 style={{ margin: "5px 0" }}>{v}</h2>
            <span style={{ color: COLORS.green, fontSize: "12px" }}>+20.1% this month</span>
          </div>
        ))}
      </div>

      {/* REVENUE OVERVIEW CHART (Matches Screenshot 120911) */}
      <div style={{ background: "white", padding: "25px", borderRadius: "16px", marginBottom: "30px" }}>
        <h3 style={{ margin: 0 }}>Revenue Overview</h3>
        <p style={{ color: COLORS.textGray, fontSize: "14px", marginBottom: "20px" }}>Monthly revenue & expenses</p>
        <div style={{ 
          height: "240px", 
          borderLeft: `1px solid ${COLORS.border}`, 
          borderBottom: `1px solid ${COLORS.border}`, 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          color: "#aaa",
          position: "relative"
        }}>
          {/* Blue Line UI */}
          <div style={{ position: "absolute", width: "80%", height: "2px", background: COLORS.blue, top: "40%", opacity: 0.5 }}></div>
          {/* Pink Line UI */}
          <div style={{ position: "absolute", width: "80%", height: "2px", background: COLORS.pink, top: "60%", opacity: 0.5 }}></div>
          <span>[ Blue & Pink Line Chart ]</span>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "25px" }}>
        <div style={{ background: "white", padding: "25px", borderRadius: "16px" }}>
          <h3>Top Selling Products</h3>
          {["Handcrafted Ceramic Mug", "Artisan Leather Wallet", "Bohemian Dream Catcher"].map((p, i) => (
            <div key={i} style={{ display: "flex", gap: "15px", marginTop: "15px", alignItems: "center" }}>
              <div style={{ width: "45px", height: "45px", background: "#f1f5f9", borderRadius: "8px" }} />
              <p style={{ margin: 0, fontWeight: "500" }}>{p}</p>
            </div>
          ))}
        </div>
        <div style={{ background: "white", padding: "25px", borderRadius: "16px" }}>
          <h3>Recent Orders</h3>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
              <span>ORD00{i}</span>
              <span style={{ fontSize: "12px", color: COLORS.teal, fontWeight: "bold" }}>Shipped</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}