import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = { email, password };

    try {
      const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("Response:", data);

      if (res.ok) {
        alert("Logged in successfully!");
        setEmail("");
        setPassword("");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Error:", error);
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

      {/* ===== Page Header ===== */}
      <div className="container-fluid page-header mb-5 bg-indigo-600">
        <div
          className="d-flex flex-column align-items-center justify-content-center pt-0 pt-lg-5"
          style={{ minHeight: "400px" }}
        >
          <h4 className="display-4 mb-3 mt-0 mt-lg-5 text-white text-uppercase font-weight-bold">
            Login
          </h4>
          <div className="d-inline-flex">
            <p className="m-0 text-white">
              <Link className="text-white text-decoration-none" to="/">
                Home
              </Link>
            </p>
            <p className="m-0 text-white px-2">/</p>
            <p className="m-0 text-white">Login</p>
          </div>
        </div>
      </div>

      {/* ===== Login Form ===== */}
      <main
        className="form-section"
        style={{ flexGrow: 1, padding: "2rem 1rem" }}
      >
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
                <div style={{ gridColumn: "span 2" }}>
                  <label
                    className="form-label"
                    style={{
                      display: "block",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      marginBottom: "0.4rem",
                      color: "#374151",
                    }}
                  >
                    Email address
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                    style={{
                      width: "100%",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "0.65rem 0.9rem",
                      fontSize: "0.95rem",
                    }}
                    placeholder="you@example.com"
                  />
                </div>

                <div style={{ gridColumn: "span 2" }}>
                  <label
                    className="form-label"
                    style={{
                      display: "block",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      marginBottom: "0.4rem",
                      color: "#374151",
                    }}
                  >
                    Password
                  </label>
                  <input
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-input"
                    style={{
                      width: "100%",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "0.65rem 0.9rem",
                      fontSize: "0.95rem",
                    }}
                    placeholder="Enter your password"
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
                    transition: "background 0.2s",
                  }}
                >
                  Login
                </button>

                <p className="form-login-text" style={{ fontSize: "0.85rem", color: "#374151" }}>
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="form-link"
                    style={{ color: "#4f46e5", fontWeight: 500 }}
                  >
                    Sign up
                  </Link>
                </p>
              </div>

              <div
                className="form-terms"
                style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.8rem", color: "#6b7280" }}
              >
                <Link to="/forgot-password" style={{ textDecoration: "underline", color: "#4f46e5" }}>
                  Forgot your password?
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
