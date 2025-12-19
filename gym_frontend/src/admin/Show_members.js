import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

const Show_members = () => {
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/admin/getmembers")
      .then((res) => res.json())
      .then((data) => setMembers(data))
      .catch((err) => console.error("Error fetching members:", err));
  }, []);

  const handleDelete = async (id) => {
    let result = await fetch(`http://localhost:4000/admin/deletemember/${id}`, {
      method: "DELETE",
    });
    result = await result.json();
    if (result && (result.deletedCount > 0 || result._id)) {
      setMembers((prev) => prev.filter((member) => member._id !== id));
    }
  };

  // 🧾 Generate PDF Invoice
 const handleDownloadInvoice = (member) => {
  const doc = new jsPDF();

  // Set "Arial-like" font (Helvetica)
  doc.setFont("helvetica", "normal");

  // Title
  doc.setFontSize(18);
  doc.text("Gym Membership Invoice", 70, 20);

  // Subtitle
  doc.setFontSize(12);
  doc.text(`Invoice Date: ${new Date().toLocaleDateString()}`, 15, 35);

  // Member details
  doc.text(`Name: ${member.name}`, 15, 50);
  doc.text(`Age: ${member.age}`, 15, 60);
  doc.text(`Gender: ${member.gender}`, 15, 70);
  doc.text(`Membership Plan: ${member.membershipPlan}`, 15, 80);
  doc.text(`Amount Paid: ₹${member.amount}`, 15, 90);
  doc.text(`Payment Mode: ${member.paymentMode}`, 15, 100);
  doc.text(
    `Joining Date: ${
      member.joiningDate
        ? new Date(member.joiningDate).toLocaleDateString()
        : "-"
    }`,
    15,
    110
  );
  doc.text(
    `Last Date: ${
      member.lastDate ? new Date(member.lastDate).toLocaleDateString() : "-"
    }`,
    15,
    120
  );

  // Footer
  doc.text("Thank you for choosing our gym!", 15, 140);
  doc.line(15, 145, 195, 145);
  doc.text("Authorized Signature", 140, 160);

  // Save file
  doc.save(`${member.name}_invoice.pdf`);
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
                  <h6>Members List</h6>
                </div>
                <div className="card-body px-0 pt-0 pb-2">
                  <div className="table-responsive p-0">
                    <table className="table align-items-center mb-0">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Age</th>
                          <th>Gender</th>
                          <th>Membership Plan</th>
                          <th>Amount (₹)</th>
                          <th>Payment Mode</th>
                          <th>Joining Date</th>
                          <th>Last Date</th>
                          <th>Invoice</th>
                          <th>Delete</th>
                          <th>Update</th>
                        </tr>
                      </thead>
                      <tbody>
                        {members.map((member) => (
                          <tr key={member._id}>
                            <td>{member.name}</td>
                            <td>{member.age}</td>
                            <td>{member.gender}</td>
                            <td>{member.membershipPlan || "—"}</td>
                            <td>{member.amount || "—"}</td>
                            <td>{member.paymentMode || "—"}</td>
                            <td>
                              {member.joiningDate
                                ? new Date(member.joiningDate).toLocaleDateString()
                                : "—"}
                            </td>
                            <td>
                              {member.lastDate
                                ? new Date(member.lastDate).toLocaleDateString()
                                : "—"}
                            </td>

                            {/* 🧾 Download Invoice */}
                            <td>
                              <button
                                className="btn btn-success btn-sm"
                                onClick={() => handleDownloadInvoice(member)}
                              >
                                Invoice
                              </button>
                            </td>

                            <td>
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDelete(member._id)}
                              >
                                Delete
                              </button>
                            </td>
                            <td>
                              <button
                                className="btn btn-info btn-sm"
                                onClick={() =>
                                  navigate(`/updatemember/${member._id}`)
                                }
                              >
                                Update
                              </button>
                            </td>
                          </tr>
                        ))}
                        {members.length === 0 && (
                          <tr>
                            <td colSpan="11" className="text-center">
                              No members found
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

export default Show_members;
