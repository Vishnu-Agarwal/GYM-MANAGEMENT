import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Add_members = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [lastDate, setLastDate] = useState("");
  const [membershipPlan, setMembershipPlan] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState("");

  // Handle plan selection
  const handlePlanChange = (e) => {
    const plan = e.target.value;
    setMembershipPlan(plan);

    // Set amount automatically based on plan
    if (plan === "1 Month") setAmount(500);
    else if (plan === "6 Months") setAmount(3000);
    else if (plan === "1 Year") setAmount(6000);
    else setAmount("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/admin/addmember", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          age,
          gender,
          joiningDate,
          lastDate,
          membershipPlan,
          amount,
          paymentMode,
        }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      await res.json();

      alert("Member added successfully ✅");
      setName("");
      setAge("");
      setGender("");
      setJoiningDate("");
      setLastDate("");
      setMembershipPlan("");
      setAmount("");
      setPaymentMode("");
    } catch (err) {
      console.error("Error adding member:", err);
      alert("Error adding member ❌");
    }
  };

  return (
    <div className="g-sidenav-show bg-gray-100">
      <Sidebar />
      <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
        <Navbar />

        <div className="container-fluid py-4">
          <div className="row">
            <div className="col-12">
              <div className="card my-4">
                <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                  <div className="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                    <h6 className="text-white text-capitalize ps-3">Add Member</h6>
                  </div>
                </div>

                <div className="card-body px-4 pb-2">
                  <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    {/* Age */}
                    <div className="mb-3">
                      <label className="form-label">Age</label>
                      <input
                        type="number"
                        className="form-control"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                      />
                    </div>

                    {/* Gender */}
                    <div className="mb-3">
                      <label className="form-label">Gender</label>
                      <select
                        className="form-control"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        required
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Joining Date */}
                    <div className="mb-3">
                      <label className="form-label">Joining Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={joiningDate}
                        onChange={(e) => setJoiningDate(e.target.value)}
                        required
                      />
                    </div>

                    {/* Last Date */}
                    <div className="mb-3">
                      <label className="form-label">Last Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={lastDate}
                        onChange={(e) => setLastDate(e.target.value)}
                      />
                    </div>

                    {/* Membership Plan */}
                    <div className="mb-3">
                      <label className="form-label">Membership Plan</label>
                      <select
                        className="form-control"
                        value={membershipPlan}
                        onChange={handlePlanChange}
                        required
                      >
                        <option value="">Select Plan</option>
                        <option value="1 Month">1 Month - ₹500</option>
                        <option value="6 Months">6 Months - ₹3000</option>
                        <option value="1 Year">1 Year - ₹6000</option>
                      </select>
                    </div>

                    {/* Amount */}
                    <div className="mb-3">
                      <label className="form-label">Amount (₹)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={amount}
                        readOnly
                      />
                    </div>

                    {/* Payment Mode */}
                    <div className="mb-3">
                      <label className="form-label">Payment Mode</label>
                      <select
                        className="form-control"
                        value={paymentMode}
                        onChange={(e) => setPaymentMode(e.target.value)}
                        required
                      >
                        <option value="">Select Mode</option>
                        <option value="Online">Online</option>
                        <option value="Cash">Cash</option>
                      </select>
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Add Member
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Add_members;
