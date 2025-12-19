import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useNavigate, useParams } from "react-router-dom";

const Update_trainer = () => {
  // Separate state for each field
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [education, setEducation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null); // kept but not used
  const {id}=useParams()
  const navigate=useNavigate()

 useEffect(() => {
  fetch("http://localhost:4000/admin/gettrainer")
    .then(res => res.json())
    .then(data => {
      const trainer = data.find(t => t._id === id); // or filter
      if (trainer) {
        setUsername(trainer.username);
        setAge(trainer.age);
        setGender(trainer.gender);
        setEducation(trainer.education);
        setDescription(trainer.description);
      }
    });
}, [id]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:4000/admin/updatetrainer/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          age,
          gender,
          education,
          description,
          image: "", // ignored for now
        }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();

      alert("Trainer updated successfully ✅");
      console.log("Response:", data);
      navigate("/show_trainer")

      // Reset form fields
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
                    <h6 className="text-white text-capitalize ps-3">Update Trainer</h6>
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
                      Update Trainer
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

export default Update_trainer;
