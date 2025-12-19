import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // OTP states
  const [emailOtp, setEmailOtp] = useState("");

  const [emailVerified, setEmailVerified] = useState(false);


  // Send OTP handlers
  const sendEmailOtp = async () => {
    if (!email) return alert("Please enter your email first!");
    try {
      const res = await fetch("http://localhost:4000/user/send-email-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      alert(data.message || "OTP sent to email!");
    } catch (err) {
      alert("Failed to send email OTP.");
    }
  };



  // Verify OTP handlers
  const verifyEmailOtp = async () => {
    try {
      const res = await fetch("http://localhost:4000/user/verify-email-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: emailOtp }),
      });
      const data = await res.json();
      if (res.ok) {
        setEmailVerified(true);
        alert("Email verified successfully!");
      } else {
        alert(data.message || "Invalid email OTP");
      }
    } catch {
      alert("Error verifying email OTP");
    }
  };



  // Signup submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!emailVerified) {
      return alert("Please verify your email and phone first.");
    }

    const formData = { name, phone, email, password, confirmPassword };

    try {
      const res = await fetch("http://localhost:4000/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Account created successfully!");
        setName("");
        setPhone("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setEmailOtp("");
     
        setEmailVerified(false);
        
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="signup-wrapper"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#f9fafb",
      }}
    >
      <Navbar />

      <div className="container-fluid page-header mb-5 bg-indigo-600">
        <div
          className="d-flex flex-column align-items-center justify-content-center pt-0 pt-lg-5"
          style={{ minHeight: "400px" }}
        >
          <h4 className="display-4 mb-3 mt-0 mt-lg-5 text-white text-uppercase font-weight-bold">
            Create Account
          </h4>
          <div className="d-inline-flex">
            <p className="m-0 text-white">
              <Link className="text-white text-decoration-none" to="/">
                Home
              </Link>
            </p>
            <p className="m-0 text-white px-2">/</p>
            <p className="m-0 text-white">Signup</p>
          </div>
        </div>
      </div>

      <main className="form-section" style={{ flexGrow: 1, padding: "2rem 1rem" }}>
        <div
          className="form-container"
          style={{
            maxWidth: "850px",
            margin: "-3rem auto 2rem auto",
            padding: "0 1rem",
          }}
        >
          <div
            className="form-box"
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "2.5rem",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            }}
          >
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* === Full Name === */}
                <div>
                  <label className="form-label">Full name</label>
                  <input
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    style={{
                      width: "100%",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "0.65rem 0.9rem",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>


                {/* === Email with OTP === */}
                <div>
                  <label className="form-label">Email address</label>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <input
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      disabled={emailVerified} 
                      style={{
                        flex: 1,
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        padding: "0.65rem 0.9rem",
                        fontSize: "0.95rem",
                      }}
                    />
                    <button
                      type="button"
                      onClick={sendEmailOtp}
                      disabled={emailVerified} 
                      style={{
                        background: "#4f46e5",
                        color: "#fff",
                        borderRadius: "6px",
                        border: "none",
                        padding: "0.55rem 0.9rem",
                      }}
                    >
                      Send OTP
                    </button>
                  </div>

                  <div style={{ marginTop: "6px", display: "flex", gap: "6px" }}>
                    <input
                      placeholder="Enter OTP"
                      value={emailOtp}
                      onChange={(e) => setEmailOtp(e.target.value)}
                       disabled={emailVerified} 
                      style={{
                        flex: 1,
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        padding: "0.5rem 0.8rem",
                        fontSize: "0.9rem",
                      }}
                    />
                    <button
                      type="button"
                      onClick={verifyEmailOtp}
                      disabled={emailVerified}
                      style={{
                        background: emailVerified ? "#16a34a" : "#4f46e5",
                        color: "#fff",
                        borderRadius: "6px",
                        border: "none",
                        padding: "0.45rem 0.9rem",
                      }}
                    >
                      {emailVerified ? "Verified" : "Verify"}
                    </button>
                  </div>
                </div>

                {/* === Password === */}
                <div>
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    style={{
                      width: "100%",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "0.65rem 0.9rem",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>

                <div>
                  <label className="form-label">Confirm password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    style={{
                      width: "100%",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "0.65rem 0.9rem",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>
              </div>

              <div
                className="form-footer"
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <button
                  type="submit"
                  className="btn-submit"
                  style={{
                    padding: "0.75rem 2rem",
                    borderRadius: "8px",
                    background: "#4f46e5",
                    color: "#fff",
                    fontWeight: 600,
                    border: "none",
                  }}
                >
                  Create account
                </button>

                <p style={{ fontSize: "0.85rem", color: "#374151" }}>
                  Already have an account?{" "}
                  <Link to="/login" style={{ color: "#4f46e5", fontWeight: 500 }}>
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
