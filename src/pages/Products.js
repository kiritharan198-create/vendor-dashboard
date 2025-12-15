import React from "react";

const COLORS = {
  bg: "#d9e9ef",
  white: "#ffffff",
  border: "#e0e0e0",
  textGray: "#666",
  teal: "#3c8398",
};

export default function AddProduct({ onSave }) {
  const card = {
    background: COLORS.white,
    borderRadius: 16,
    padding: 25,
    marginBottom: 25,
  };

  const input = {
    width: "100%",
    padding: 12,
    borderRadius: 8,
    border: `1px solid ${COLORS.border}`,
    marginBottom: 15,
  };

  return (
    <div style={{ padding: "40px 10%", background: COLORS.bg }}>
      <h2 style={{ marginBottom: 30 }}>Add New Product</h2>

      {/* Product Images */}
      <div style={card}>
        <h4>Product Images</h4>
        <p style={{ color: COLORS.textGray, fontSize: 13 }}>
          Upload high-quality images of your product.
        </p>

        <div style={{
          border: "2px dashed #cbd5e1",
          borderRadius: 12,
          padding: 50,
          textAlign: "center",
          color: COLORS.textGray
        }}>
          ☁️ Drag and drop your images here or click to browse
        </div>

        {/* Image preview UI only */}
        <div style={{ display: "flex", gap: 15, marginTop: 20 }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} style={{
              width: 70,
              height: 70,
              borderRadius: 10,
              border: `1px solid ${COLORS.border}`,
              background: "#f8fafc"
            }} />
          ))}
        </div>
      </div>

      {/* Basic Information */}
      <div style={card}>
        <h4>Basic Information</h4>
        <input style={input} placeholder="Product Title" />
        <textarea style={{ ...input, height: 100 }} placeholder="Product description" />

        <div style={{ display: "flex", gap: 20 }}>
          <select style={input}>
            <option>Home Decor</option>
            <option>Accessories</option>
            <option>Gifts</option>
          </select>
          <input style={input} placeholder="Keywords / Tags" />
        </div>
      </div>

      {/* Pricing */}
      <div style={card}>
        <h4>Pricing & Inventory</h4>
        <div style={{ display: "flex", gap: 20 }}>
          <input style={input} placeholder="Price ($)" />
          <input style={input} placeholder="Stock Quantity" />
        </div>
      </div>

      {/* Additional */}
      <div style={card}>
        <h4>Additional Details</h4>
        <div style={{ display: "flex", gap: 20 }}>
          <input style={input} placeholder="Material" />
          <input style={input} placeholder="Weight (kg)" />
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 15 }}>
        <button
          style={{
            padding: "10px 22px",
            borderRadius: 8,
            border: "1px solid #ccc",
            background: "white",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>

        {/* ✅ THIS BUTTON GOES TO MANAGE PRODUCTS */}
        <button
          onClick={onSave}
          style={{
            padding: "10px 22px",
            borderRadius: 8,
            border: "none",
            background: COLORS.teal,
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Save Product
        </button>
      </div>
    </div>
  );
}
