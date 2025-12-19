import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useParams, useNavigate } from "react-router-dom";

const Update_blog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [datetime, setDatetime] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/admin/getblogs")
      .then((res) => res.json())
      .then((data) => {
        const blog = data.find((b) => b._id === id);
        if (blog) {
          setTitle(blog.title);
          setDescription(blog.description);
          setDatetime(blog.datetime);
        }
      })
      .catch((err) => console.error("Error fetching blog:", err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `http://localhost:4000/admin/updateblog/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, description, datetime }),
        }
      );

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      await res.json();

      alert("Blog updated successfully ✅");
      navigate("/show_blog");
    } catch (err) {
      console.error("Error updating blog:", err);
      alert("Error updating blog ❌");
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
                    <h6 className="text-white text-capitalize ps-3">Update Blog</h6>
                  </div>
                </div>
                <div className="card-body px-4 pb-2">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Title</label>
                      <input
                        type="text"
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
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
                      <label className="form-label">Date & Time</label>
                      <input
                        type="datetime-local"
                        className="form-control"
                        value={datetime}
                        onChange={(e) => setDatetime(e.target.value)}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Update Blog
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

export default Update_blog;
