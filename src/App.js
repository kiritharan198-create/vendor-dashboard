import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products"; 
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Reviews from "./pages/Reviews";
import Settings from "./pages/Settings";

const COLORS = {
  bg: "#d9e9ef",
  white: "#ffffff",
  teal: "#3c8398",
  textGray: "#666666",
  border: "#e0e0e0",
  inputBg: "#f1f4f6"
};

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <Dashboard />;
      case "products":  return <Products />;
      case "orders":    return <Orders />;
      case "profile":   return <Profile />;
      case "reviews":   return <Reviews />;
      case "settings":  return <Settings />;
      default:          return <Dashboard />;
    }
  };

  return (
    <div style={{ 
      fontFamily: "'Inter', sans-serif", 
      backgroundColor: COLORS.bg, 
      height: "100vh", // Force app to fill the screen height
      display: "flex", 
      flexDirection: "column", 
      overflow: "hidden" // Prevent the whole body from scrolling
    }}>
      
      {/* FIXED HEADER */}
      <nav style={{ 
        backgroundColor: COLORS.white, 
        padding: "5px 40px", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between", 
        borderBottom: `1px solid ${COLORS.border}`,
        flexShrink: 0 // Prevents header from collapsing
      }}>
        <div style={{ width: "120px", fontWeight: "bold", color: COLORS.teal }}>AR ONE</div> 
        <div style={{ display: "flex", gap: "25px" }}>
          {["Dashboard", "Products", "Orders", "Profile", "Reviews", "Settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              style={{
                background: "none", border: "none", padding: "15px 5px", cursor: "pointer", fontSize: "14px",
                color: activeTab === tab.toLowerCase() ? COLORS.teal : COLORS.textGray,
                fontWeight: activeTab === tab.toLowerCase() ? "bold" : "500",
                borderBottom: activeTab === tab.toLowerCase() ? `2px solid ${COLORS.teal}` : "2px solid transparent"
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <div style={{ background: COLORS.inputBg, padding: "6px 12px", borderRadius: "6px", fontSize: "12px", color: COLORS.textGray }}>🔍 Search</div>
          <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "#cbd5e1", border: "1px solid white" }} />
        </div>
      </nav>

      {/* SCROLLABLE MAIN CONTENT AREA */}
      <main style={{ 
        flex: 1, // Takes up all remaining vertical space
        overflowY: "auto", // Enables the side scrollbar for long forms
        backgroundColor: COLORS.bg 
      }}>
        {renderContent()}
      </main>

      {/* FIXED SLIM FOOTER */}
      <footer style={{ 
        backgroundColor: COLORS.white, 
        padding: "10px 10%", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        borderTop: `1px solid ${COLORS.border}`,
        flexShrink: 0 // Prevents footer from collapsing
      }}>
        <div>
           <p style={{ color: COLORS.textGray, fontSize: "11px", margin: 0 }}>
             © 2025 AR One Vendor. All rights reserved.
           </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          <div style={{ textAlign: "right" }}>
            <h4 style={{ margin: 0, fontSize: "12px", color: "#333" }}>AR One Crafts & Gifts</h4>
          </div>
          <div style={{ display: "flex", gap: "12px", fontSize: "14px" }}>
             <span style={{ cursor: "pointer" }}>🐦</span> 
             <span style={{ cursor: "pointer" }}>📷</span> 
             <span style={{ cursor: "pointer" }}>📘</span>
          </div>
        </div>
      </footer>
    </div>
  );
}