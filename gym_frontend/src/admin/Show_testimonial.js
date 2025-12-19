import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Show_testimonial = () => {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState([]);

  // Fetch testimonials from backend
  useEffect(() => {
    fetch("http://localhost:4000/admin/gettestimonials")
      .then((res) => res.json())
      .then((data) => setTestimonials(data))
      .catch((err) => console.error("Error fetching testimonials:", err));
  }, []);

  // Delete testimonial
  const handleDelete = async (id) => {
    let result = await fetch(
      `http://localhost:4000/admin/deletetestimonial/${id}`,
      {
        method: "DELETE",
      }
    );
    result = await result.json();

    if (result.success) {
      setTestimonials((prev) => prev.filter((t) => t._id !== id));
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
              <div className="card mb-4">
                <div className="card-header pb-0">
                  <h6>Testimonials List</h6>
                </div>
                <div className="card-body px-0 pt-0 pb-2">
                  <div className="table-responsive p-0">
                    <table className="table align-items-center mb-0">
                      <thead>
                        <tr>
                          <th>Client Name</th>
                          <th>Position</th>
                          <th>Description</th>
                          <th>Image</th>
                          <th>Delete</th>
                          <th>Update</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testimonials.map((t) => (
                          <tr key={t._id}>
                            <td>{t.clientName}</td>
                            <td>{t.position}</td>
                            <td>{t.description}</td>
                            <td>
                              {t.image ? (
                                <img
                                  src={t.image}
                                  alt="testimonial"
                                  style={{ width: "60px", height: "60px", borderRadius: "50%" }}
                                />
                              ) : (
                                "No Image"
                              )}
                            </td>
                            <td>
                              <button onClick={() => handleDelete(t._id)}>
                                Delete
                              </button>
                            </td>
                            <td>
                              <button
                                onClick={() =>
                                  navigate(`/updatetestimonial/${t._id}`)
                                }
                              >
                                Update
                              </button>
                            </td>
                          </tr>
                        ))}
                        {testimonials.length === 0 && (
                          <tr>
                            <td colSpan="6" className="text-center">
                              No testimonials found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Show_testimonial;
