import React from "react";

const COLORS = {
  textGray: "#666666",
  white: "#ffffff",
  teal: "#3c8398",
  border: "#e0e0e0",
  starYellow: "#fbbf24",
  bgLight: "#f8fafc"
};

// --- Sub-Component: Individual Review Card ---
const ReviewCard = ({ name, date, rating, comment, productName, productImg }) => (
  <div style={{ background: COLORS.white, padding: "25px", borderRadius: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.03)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>
      <div style={{ display: "flex", gap: "12px", marginBottom: "15px" }}>
        <div style={{ width: "40px", height: "40px", background: "#cbd5e1", borderRadius: "50%" }} />
        <div>
          <p style={{ margin: 0, fontWeight: "bold", fontSize: "14px" }}>{name}</p>
          <p style={{ margin: 0, fontSize: "12px", color: COLORS.textGray }}>{date}</p>
        </div>
      </div>
      <p style={{ color: COLORS.starYellow, margin: "0 0 10px 0", fontSize: "14px" }}>
        {"★".repeat(rating)}{"☆".repeat(5 - rating)}
      </p>
      <p style={{ fontSize: "13px", color: "#444", lineHeight: "1.6", marginBottom: "20px" }}>
        {comment}
      </p>
    </div>

    {/* View Product Option Section */}
    <div style={{ background: COLORS.bgLight, padding: "10px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ width: "35px", height: "35px", background: "#ddd", borderRadius: "4px" }}></div>
        <p style={{ margin: 0, fontSize: "11px", fontWeight: "bold", maxWidth: "80px", lineHeight: "1.2" }}>{productName}</p>
      </div>
      <button style={{ background: "none", border: "none", color: COLORS.textGray, fontSize: "11px", fontWeight: "bold", cursor: "pointer", textDecoration: "none" }}>
        View Product
      </button>
    </div>
  </div>
);

export default function Reviews() {
  const reviewsData = [
    { name: "Emma R.", date: "July 26, 2024", rating: 5, comment: "This handcrafted ceramic mug is absolutely stunning! The quality is superb, and it feels so comfortable to hold. It arrived quickly and was...", productName: "Handcrafted Ceramic Mug" },
    { name: "Liam K.", date: "July 25, 2024", rating: 4, comment: "The artisanal leather journal is well-made and the leather feels luxurious. I appreciate the craftsmanship. My only minor feedback is that the pages could...", productName: "Artisanal Leather Journal" },
    { name: "Olivia M.", date: "July 21, 2024", rating: 5, comment: "I ordered the custom engraved wooden coasters as a gift, and they turned out perfectly! The engraving is precise and the wood quality is excellent. My friend...", productName: "Custom Engraved Wooden Coasters" },
    // Add more items to fill the grid as needed
  ];

  return (
    <div style={{ padding: "40px 10%" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "10px" }}>Customer Reviews</h1>
      <p style={{ color: COLORS.textGray, marginBottom: "40px" }}>Gain valuable insights into customer satisfaction and product performance. Monitor feedback to enhance your offerings and build a stronger brand reputation.</p>

      {/* Overall Rating Header */}
      <div style={{ background: COLORS.white, padding: "30px", borderRadius: "20px", textAlign: "center", marginBottom: "40px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
        <h2 style={{ fontSize: "56px", margin: "0 0 10px 0" }}>4.1</h2>
        <div style={{ color: COLORS.starYellow, fontSize: "24px", marginBottom: "10px" }}>★★★★☆</div>
        <p style={{ fontWeight: "bold", margin: 0 }}>Overall Rating</p>
        <p style={{ color: COLORS.textGray, fontSize: "14px", marginTop: "5px" }}>9 Total Reviews</p>
        <button style={{ marginTop: "20px", background: "none", border: "none", color: COLORS.teal, fontWeight: "bold", cursor: "pointer", fontSize: "14px" }}>
          View Detailed Report
        </button>
      </div>

      {/* Filter Options Section */}
      <div style={{ background: COLORS.white, padding: "20px", borderRadius: "16px", marginBottom: "30px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
          <label style={{ fontSize: "13px", fontWeight: "bold" }}>Filter by Product:</label>
          <select style={{ padding: "8px 12px", borderRadius: "8px", border: `1px solid ${COLORS.border}`, fontSize: "13px" }}>
            <option>All Products</option>
          </select>
          <div style={{ display: "flex", gap: "8px", marginLeft: "10px" }}>
            <button style={{ background: COLORS.teal, color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" }}>All Reviews</button>
            {[5, 4, 3, 2, 1].map(star => (
              <button key={star} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, padding: "6px 12px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" }}>
                {star} ★
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
          <label style={{ fontSize: "13px", fontWeight: "bold" }}>Sort By:</label>
          <select style={{ padding: "8px 12px", borderRadius: "8px", border: `1px solid ${COLORS.border}`, fontSize: "13px" }}>
            <option>Most Recent</option>
          </select>
        </div>
      </div>

      {/* Reviews Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "25px" }}>
        {reviewsData.map((review, index) => (
          <ReviewCard key={index} {...review} />
        ))}
      </div>
    </div>
  );
}