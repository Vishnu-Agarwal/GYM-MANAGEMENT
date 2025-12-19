import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Add_trainer = () => {
  // Separate state for each field
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [education, setEducation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(); // kept but not used

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();
    formData.append("username", username);
    formData.append("age", age);
    formData.append("gender", gender);
    formData.append("education", education);
    formData.append("description", description);
    if (image) formData.append("image", image);

    const res = await fetch("http://localhost:4000/admin/addtrainer", {
      method: "POST",
      body: formData, // NO HEADERS
    });

    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    const data = await res.json();

    alert("Trainer added successfully ✅");
    console.log("Response:", data);

    // Reset fields
    setUsername("");
    setAge("");
    setGender("");
    setEducation("");
    setDescription("");
    setImage(null);

  } catch (err) {
    console.error("Error adding trainer:", err);
    alert("Error adding trainer ❌");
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
                    <h6 className="text-white text-capitalize ps-3">Add Trainer</h6>
                  </div>
                </div>
                <div className="card-body px-4 pb-2">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Username</label>
                      <input
                        type="text"
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                      />
                    </div>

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

                    <div className="mb-3">
                      <label className="form-label">Education</label>
                      <input
                        type="text"
                        className="form-control"
                        value={education}
                        onChange={(e) => setEducation(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Description</label>
                      <textarea
                        className="form-control"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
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
                      Add Trainer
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

export default Add_trainer;
