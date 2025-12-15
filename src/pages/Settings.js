import React from "react";

const COLORS = { 
  textGray: "#666666", 
  teal: "#3c8398", 
  inputBg: "#f1f4f6", 
  border: "#e0e0e0",
  white: "#ffffff"
};

const SettingCard = ({ title, subtitle, children }) => (
  <div style={{ background: COLORS.white, padding: "30px", borderRadius: "16px", marginBottom: "25px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
    <h3 style={{ marginTop: 0, marginBottom: "5px", fontSize: "18px" }}>{title}</h3>
    <p style={{ color: COLORS.textGray, fontSize: "13px", marginBottom: "20px" }}>{subtitle}</p>
    {children}
  </div>
);

const InputField = ({ label, placeholder }) => (
  <div style={{ marginBottom: "15px" }}>
    <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>{label}</label>
    <input 
      placeholder={placeholder}
      style={{ width: "100%", padding: "12px", borderRadius: "8px", border: `1px solid ${COLORS.border}`, background: COLORS.inputBg, boxSizing: "border-box", fontSize: "14px" }} 
    />
  </div>
);

const CheckboxItem = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
    <input type="checkbox" style={{ width: "16px", height: "16px", cursor: "pointer" }} defaultChecked />
    <label style={{ fontSize: "14px", color: "#333", cursor: "pointer" }}>{label}</label>
  </div>
);

export default function Settings() {
  return (
    <div style={{ padding: "40px 15%", maxWidth: "1000px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "10px" }}>Vendor Settings</h1>
      <p style={{ color: COLORS.textGray, marginBottom: "30px" }}>Manage your account information, contact details, and shop preferences.</p>

      {/* Account Information */}
      <SettingCard title="Account Information" subtitle="Update your personal account details.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <InputField label="Full Name" placeholder="Eleanor Vance" />
          <InputField label="Username" placeholder="arone_crafts" />
          <InputField label="Current Password" placeholder="••••••••" />
          <InputField label="New Password" placeholder="••••••••" />
        </div>
      </SettingCard>

      {/* Contact Details */}
      <SettingCard title="Contact Details" subtitle="Manage your email address, phone number, and business address.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <InputField label="Email" placeholder="arone.crafts@example.com" />
          <InputField label="Phone Number" placeholder="+1 (555) 927-6543" />
        </div>
        <div style={{ marginTop: "15px" }}>
          <InputField label="Business Address" placeholder="456 Craftsmanship Rd, Market City, NY 10001" />
        </div>
      </SettingCard>

      {/* Shop Preferences */}
      <SettingCard title="Shop Preferences" subtitle="Customize your shop's appearance and operational settings.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <InputField label="Shop Name" placeholder="AR One Crafts & Gifts" />
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", marginBottom: "8px" }}>Default Product Category</label>
            <select style={{ width: "100%", padding: "12px", borderRadius: "8px", border: `1px solid ${COLORS.border}`, background: COLORS.inputBg, fontSize: "14px" }}>
              <option>Handmade Home Decor</option>
            </select>
          </div>
        </div>
        <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", marginBottom: "8px" }}>Shop Description</label>
        <textarea 
          rows="3" 
          style={{ width: "100%", padding: "12px", borderRadius: "8px", border: `1px solid ${COLORS.border}`, background: COLORS.inputBg, boxSizing: "border-box", fontSize: "14px", resize: "none" }}
          placeholder="Offering a curated selection of handcrafted home decor..."
        />
        <div style={{ marginTop: "15px" }}>
          <CheckboxItem label="Make my shop publicly visible" />
        </div>
      </SettingCard>

      {/* Notification Settings */}
      <SettingCard title="Notification Settings" subtitle="Decide what email notifications you want to receive.">
        <CheckboxItem label="Email me about new orders" />
        <CheckboxItem label="Email me about new product reviews" />
        <CheckboxItem label="Send me marketing and announcement emails" />
        <CheckboxItem label="Subscribe to AR One Crafts & Gifts newsletter" />
      </SettingCard>

      {/* Payment & Billing */}
      <SettingCard title="Payment & Billing" subtitle="Manage your payout methods and billing information. (Coming Soon)">
        <p style={{ fontSize: "13px", color: COLORS.textGray, fontStyle: "italic", marginBottom: "20px" }}>
          This section is under development. Please check back later for updates.
        </p>
        <button style={{ background: "none", border: `1px solid ${COLORS.border}`, padding: "8px 15px", borderRadius: "6px", color: COLORS.textGray, fontSize: "12px", cursor: "not-allowed" }}>
          View Payment Methods
        </button>
      </SettingCard>

      {/* Save Button Container */}
      <div style={{ display: "flex", justifyContent: "flex-end", paddingBottom: "50px" }}>
        <button style={{ 
          background: COLORS.teal, 
          color: "white", 
          border: "none", 
          padding: "12px 25px", 
          borderRadius: "8px", 
          cursor: "pointer", 
          fontWeight: "bold",
          fontSize: "14px"
        }}>
          Save Changes
        </button>
      </div>
    </div>
  );
}