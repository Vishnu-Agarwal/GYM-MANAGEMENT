import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Show_contact = () => {
  const [contacts, setContacts] = useState([]);

  // Fetch all contacts
  const fetchContacts = () => {
    fetch("http://localhost:4000/user/getcontacts")
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((err) => console.error("Error fetching contacts:", err));
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Mark as read
  const handleRead = async (id) => {
    const res = await fetch(`http://localhost:4000/user/readcontact/${id}`, {
      method: "PUT",
    });
    const updated = await res.json();

    // ✅ Update state immediately without refetching everything
    setContacts((prev) =>
      prev.map((c) => (c._id === id ? { ...c, unreaded: "read" } : c))
    );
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
                  <h6>Contact Messages</h6>
                </div>
                <div className="card-body px-0 pt-0 pb-2">
                  <div className="table-responsive p-0">
                    <table className="table align-items-center mb-0 text-center">
                      <thead className="text-center">
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Subject</th>
                          <th>Message</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {contacts.length > 0 ? (
                          contacts.map((c) => (
                            <tr key={c._id}>
                              <td>{c.name}</td>
                              <td>{c.email}</td>
                              <td>{c.subject}</td>
                              <td>{c.message}</td>
                              <td>
                                {c.unreaded === "read" ? (
                                  "✅ Read"
                                ) : (
                                  <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => handleRead(c._id)}
                                  >
                                    Mark as Read
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="text-center">
                              No contact messages found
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

export default Show_contact;
