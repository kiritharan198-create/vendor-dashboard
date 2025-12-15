import React from "react";

const COLORS = {
  bg: "#d9e9ef",
  white: "#ffffff",
  textGray: "#666666",
  border: "#e0e0e0",
  teal: "#3c8398"
};

export default function Orders() {
  const orderData = [
    { id: "ORD0001", customer: "Alice Wonderland", date: "2023-10-26", items: 3, total: "$125.50", status: "Delivered" },
    { id: "ORD0002", customer: "Bob The Builder", date: "2023-10-25", items: 1, total: "$49.99", status: "Shipped" },
    { id: "ORD0003", customer: "Charlie Chaplin", date: "2023-10-24", items: 2, total: "$75.00", status: "Pending" },
  ];

  return (
    <div style={{ padding: "40px 10%" }}>
      <h1>Orders Received</h1>
      <p style={{ color: COLORS.textGray, marginBottom: "30px" }}>Manage all incoming customer orders and track their status.</p>
      
      {/* Order Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "30px" }}>
        {[{l: "Total Orders", v: "154"}, {l: "Pending Orders", v: "12"}, {l: "Shipped Orders", v: "105"}, {l: "Delivered Orders", v: "37"}].map((stat, i) => (
          <div key={i} style={{ background: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
            <p style={{ fontSize: "12px", color: COLORS.textGray, margin: "0 0 10px 0" }}>{stat.l}</p>
            <h2 style={{ margin: 0 }}>{stat.v}</h2>
          </div>
        ))}
      </div>

      {/* Orders Table */}
      <div style={{ background: "white", borderRadius: "16px", padding: "25px" }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h3>Recent Orders</h3>
          <input style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ddd' }} placeholder="Search orders..." />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ borderBottom: `1px solid ${COLORS.border}`, fontSize: "13px", color: COLORS.textGray }}>
            <tr>
              <th style={{ padding: "15px" }}>Order ID</th>
              <th>Customer Name</th>
              <th>Order Date</th>
              <th>Total Items</th>
              <th>Total Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orderData.map((order, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                <td style={{ padding: "15px", fontWeight: "600" }}>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.items}</td>
                <td style={{ fontWeight: 'bold' }}>{order.total}</td>
                <td>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold',
                    backgroundColor: order.status === 'Delivered' ? '#dcfce7' : '#fef3c7',
                    color: order.status === 'Delivered' ? '#166534' : '#92400e'
                  }}>{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}