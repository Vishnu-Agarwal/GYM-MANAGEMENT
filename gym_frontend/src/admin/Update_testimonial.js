import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useParams, useNavigate } from "react-router-dom";

const Update_testimonial = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [clientName, setClientname] = useState("");
  const [position, setPosition] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  // Fetch existing testimonial data
  useEffect(() => {
    fetch(`http://localhost:4000/admin/gettestimonials`)
      .then((res) => res.json())
      .then((data) => {
        const testimonial = data.find((t) => t._id === id);
        if (testimonial) {
          setClientname(testimonial.clientName);
          setPosition(testimonial.position);
          setDescription(testimonial.description);
          setImage(testimonial.image);
        }
      })
      .catch((err) => console.error("Error fetching testimonial:", err));
  }, [id]);

  // Handle update form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:4000/admin/updatetestimonial/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientName,
            position,
            description,
            image,
          }),
        }
      );

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();

      alert("Testimonial updated successfully ✅");
      console.log("Response:", data);

      navigate("/show_testimonial"); // redirect to list page
    } catch (err) {
      console.error("Error updating testimonial:", err);
      alert("Error updating testimonial ❌");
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
                    <h6 className="text-white text-capitalize ps-3">
                      Update Testimonial
                    </h6>
                  </div>
                </div>
                <div className="card-body px-4 pb-2">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Client Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={clientName}
                        onChange={(e) => setClientname(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Position</label>
                      <input
                        type="text"
                        className="form-control"
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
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

                    <div className="mb-3">
                      <label className="form-label">Image (Optional)</label>
                      <input
                        type="text"
                        className="form-control"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="Enter image URL or leave blank"
                      />
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Update Testimonial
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

export default Update_testimonial;
