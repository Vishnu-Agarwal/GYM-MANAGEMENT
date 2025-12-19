import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Show_benefit = () => {
  const navigate = useNavigate();
  const [benefits, setBenefits] = useState([]);

  // Fetch benefits from backend
  useEffect(() => {
    fetch("http://localhost:4000/admin/getbenefit")
      .then((res) => res.json())
      .then((data) => setBenefits(data))
      .catch((err) => console.error("Error fetching benefits:", err));
  }, []);

  const handledelete = async (id) => {
    let result = await fetch(`http://localhost:4000/admin/benefitdelete/${id}`, {
      method: "DELETE",
    });
    result = await result.json();
    if (result.deletedCount > 0) {
      setBenefits((prev) => prev.filter((benefit) => benefit._id !== id));
    }
  };

  return (
    <>
      <div className="g-sidenav-show bg-gray-100">
        <Sidebar />
        <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
          <Navbar />

          <div className="container-fluid py-4">
            <div className="row">
              <div className="col-12">
                <div className="card mb-4">
                  <div className="card-header pb-0">
                    <h6>Benefits List</h6>
                  </div>
                  <div className="card-body px-0 pt-0 pb-2">
                    <div className="table-responsive p-0">
                      <table className="table align-items-center mb-0">
                        <thead>
                          <tr>
                            <th>Benefit Name</th>
                            <th>Description</th>
                            <th>Image</th>
                            <th>Delete</th>
                            <th>Update</th>
                          </tr>
                        </thead>
                        <tbody>
                          {benefits.map((benefit) => (
                            <tr key={benefit._id}>
                              <td>{benefit.benifitname}</td>
                              <td>{benefit.description}</td>
                              <td>{benefit.image || "No Image"}</td>
                              <td>
                                <button onClick={() => handledelete(benefit._id)}>
                                  Delete
                                </button>
                              </td>
                              <td>
                                <button onClick={() => navigate(`/updatebenefit/${benefit._id}`)}>
                                  Update
                                </button>
                              </td>
                            </tr>
                          ))}
                          {benefits.length === 0 && (
                            <tr>
                              <td colSpan="5" className="text-center">
                                No benefits found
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
    </>
  );
};

export default Show_benefit;
