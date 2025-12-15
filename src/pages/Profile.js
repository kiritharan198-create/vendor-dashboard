import React from "react";

const COLORS = {
  teal: "#3c8398",
  textGray: "#666666",
  white: "#ffffff",
  border: "#e0e0e0",
  bgLight: "#f1f4f6",
  starYellow: "#fbbf24",
};

export default function Profile() {
  return (
    <div style={{ padding: "40px 10%", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", fontSize: "28px", fontWeight: "bold" }}>
        Vendor Profile
      </h1>

      {/* --- HERO SECTION --- */}
      <div style={{ borderRadius: "16px", overflow: "hidden", position: "relative", marginBottom: "40px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
        {/* Replace the URL with your actual banner image */}
        <div style={{ 
          height: "350px", 
          background: "linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=1200') center/cover" 
        }} />
        
        {/* Floating Shop Name Label */}
        <div style={{ 
          position: "absolute", 
          bottom: "40px", 
          left: "50%", 
          transform: "translateX(-50%)", 
          background: "white", 
          padding: "15px 50px", 
          borderRadius: "12px", 
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          textAlign: "center"
        }}>
          <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "bold" }}>Artisanal Creations by Sarah</h2>
        </div>
      </div>

      {/* --- MAIN CONTENT GRID --- */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 350px", gap: "30px", marginBottom: "30px" }}>
        
        {/* LEFT COLUMN: Info Boxes */}
        <div>
          {/* About Our Shop */}
          <div style={{ background: "white", padding: "30px", borderRadius: "16px", marginBottom: "25px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
            <h3 style={{ marginTop: 0, fontSize: "18px" }}>About Our Shop</h3>
            <p style={{ color: COLORS.textGray, fontSize: "13px", marginBottom: "15px" }}>Share your story, your craft, and what makes your products unique.</p>
            <textarea 
              defaultValue="Welcome to Artisanal Creations by Sarah! We specialize in unique, handcrafted pottery and ceramic art, inspired by nature's serene beauty. Each piece is meticulously designed and fired with passion, bringing a touch of elegance and warmth to your home. Explore our collection for bespoke gifts and timeless decor that tell a story."
              rows="6"
              style={{ width: "100%", padding: "12px", borderRadius: "8px", border: `1px solid ${COLORS.border}`, background: "#fcfcfc", boxSizing: "border-box", fontSize: "14px", lineHeight: "1.6", resize: "none" }}
            />
          </div>

          {/* Contact Information */}
          <div style={{ background: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
            <h3 style={{ marginTop: 0, fontSize: "18px" }}>Contact Information</h3>
            <p style={{ color: COLORS.textGray, fontSize: "13px", marginBottom: "20px" }}>Keep your contact details up-to-date for customers and support.</p>
            
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px' }}>Email Address</label>
              <input style={{ width: '100%', padding: '12px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, boxSizing: "border-box" }} defaultValue="sarah@artisanalcreations.com" />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px' }}>Phone Number</label>
              <input style={{ width: '100%', padding: '12px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, boxSizing: "border-box" }} defaultValue="(555) 123-4567" />
            </div>

            <div style={{ marginBottom: "5px" }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px' }}>Shop Address</label>
              <input style={{ width: '100%', padding: '12px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, boxSizing: "border-box" }} defaultValue="789 Clay Lane, Studio City, CA 90210" />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Rating Card */}
        <div style={{ 
          background: "#ecf2f8", // Matching the blue-tinted card in screenshot
          padding: "40px", 
          borderRadius: "16px", 
          textAlign: "center", 
          alignSelf: 'start',
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100%"
        }}>
          <h3 style={{ color: "#333", fontSize: "20px", marginBottom: "10px" }}>Vendor Rating</h3>
          <p style={{ fontSize: "28px", margin: "10px 0", color: COLORS.starYellow }}>★ ★ ★ ★ ★</p>
          <h1 style={{ fontSize: "72px", margin: "0", color: "#333", fontWeight: "bold" }}>4.8</h1>
          <p style={{ color: COLORS.textGray, fontSize: "14px" }}>Based on 125 Reviews</p>
        </div>
      </div>

      {/* --- FOOTER BUTTONS --- */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "15px", paddingBottom: "60px" }}>
        <button style={{ 
          padding: "12px 30px", 
          borderRadius: "8px", 
          border: `1px solid ${COLORS.border}`, 
          background: "white", 
          cursor: "pointer", 
          fontWeight: "bold",
          color: COLORS.textGray
        }}>
          Cancel
        </button>
        <button style={{ 
          padding: "12px 30px", 
          borderRadius: "8px", 
          border: "none", 
          background: COLORS.teal, 
          color: "white", 
          fontWeight: "bold", 
          cursor: "pointer",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
        }}>
          Save Changes
        </button>
      </div>
    </div>
  );
}