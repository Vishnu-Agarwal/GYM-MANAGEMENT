import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Add_benefit = () => {
  // Separate state for each field
  const [benifitname, setBenifitname] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null); // kept but not uploaded yet

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/admin/addbenefit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          benifitname,
          description,
          image: "", // ignored for now
        }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();

      alert("Benefit added successfully ✅");
      console.log("Response:", data);

      // Reset form fields
      setBenifitname("");
      setDescription("");
      setImage(null);
    } catch (err) {
      console.error("Error adding benefit:", err);
      alert("Error adding benefit ❌");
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
                    <h6 className="text-white text-capitalize ps-3">Add Benefit</h6>
                  </div>
                </div>
                <div className="card-body px-4 pb-2">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Benefit Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={benifitname}
                        onChange={(e) => setBenifitname(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Description</label>
                      <textarea
                        className="form-control"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                      />
                    </div>

                    {/* Image field exists but not used */}
                    <div className="mb-3">
                      <label className="form-label">Image (Optional)</label>
                      <input
                        type="file"
                        className="form-control"
                        onChange={(e) => setImage(e.target.files[0])}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Add Benefit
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

export default Add_benefit;
