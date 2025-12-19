import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Show_blog = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/admin/getblogs")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  const handleDelete = async (id) => {
    let result = await fetch(`http://localhost:4000/admin/deleteblog/${id}`, {
      method: "DELETE",
    });
    result = await result.json();
    if (result.success) {
      setBlogs((prev) => prev.filter((b) => b._id !== id));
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
                  <h6>Blogs List</h6>
                </div>
                <div className="card-body px-0 pt-0 pb-2">
                  <div className="table-responsive p-0">
                    <table className="table align-items-center mb-0">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Description</th>
                          <th>Date & Time</th>
                          <th>Delete</th>
                          <th>Update</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blogs.map((b) => (
                          <tr key={b._id}>
                            <td>{b.title}</td>
                            <td>{b.description}</td>
                            <td>{b.datetime}</td>
                            <td>
                              <button onClick={() => handleDelete(b._id)}>
                                Delete
                              </button>
                            </td>
                            <td>
                              <button
                                onClick={() => navigate(`/updateblog/${b._id}`)}
                              >
                                Update
                              </button>
                            </td>
                          </tr>
                        ))}
                        {blogs.length === 0 && (
                          <tr>
                            <td colSpan="5" className="text-center">
                              No blogs found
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

export default Show_blog;
