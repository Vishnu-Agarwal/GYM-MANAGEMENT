import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const times = [
  "6.00am - 8.00am",
  "10.00am - 12.00am",
  "5.00pm - 7.00pm",
  "7.00pm - 9.00pm",
];

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const Show_classes = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [classname, setClassname] = useState("");
  const [trainer, setTrainer] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");

  // Fetch all classes
  const fetchClasses = async () => {
    try {
      const res = await fetch("http://localhost:4000/admin/getclasses");
      const data = await res.json();
      setClasses(data);
    } catch (err) {
      console.error("Error fetching classes:", err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Delete class
  const handleDelete = async (id) => {
    if (!id) return;
    try {
      await fetch(`http://localhost:4000/admin/deleteclass/${id}`, {
        method: "DELETE",
      });
      setClasses((prev) => prev.filter((cls) => cls._id !== id));
    } catch (err) {
      console.error("Error deleting class:", err);
    }
  };

  // Open modal to Add or Edit class
  const handleEdit = (cls = null, dayParam = "", timeParam = "") => {
    if (cls) {
      setSelectedClass(cls);
      setClassname(cls.classname);
      setTrainer(cls.trainer);
      setDay(cls.day);
      setTime(cls.time);
    } else {
      setSelectedClass(null);
      setClassname("");
      setTrainer("");
      setDay(dayParam);
      setTime(timeParam);
    }
    window.$("#updateModal").modal("show");
  };

  // Add or Update class
  const handleUpdate = async () => {
    try {
      const method = selectedClass ? "PUT" : "POST";
      const url = selectedClass
        ? `http://localhost:4000/admin/updateclass/${selectedClass._id}`
        : "http://localhost:4000/admin/addclass";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classname, trainer, day, time }),
      });

      window.$("#updateModal").modal("hide");
      fetchClasses();
    } catch (err) {
      console.error("Error saving class:", err);
    }
  };

  // Get class for a specific day and time
  const getClassForCell = (time, day) =>
    classes.find((cls) => cls.time === time && cls.day === day);

  // Table Cell component
  const ClassCell = ({ day, time }) => {
    const cls = getClassForCell(time, day);
    return (
      <td>
        {cls ? (
          <>
            <h5>{cls.classname}</h5>
            <p>{cls.trainer}</p>
          </>
        ) : (
          <span className="text-muted">No Class</span>
        )}
        <div className="mt-2">
          <button
            className="btn btn-sm btn-warning me-1"
            onClick={() => handleEdit(cls, day, time)}
          >
            {cls ? "Update" : "Add"}
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDelete(cls?._id)}
            disabled={!cls}
          >
            Delete
          </button>
        </div>
      </td>
    );
  };

  return (
    <div className="g-sidenav-show bg-gray-100">
      <Sidebar />
      <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
        <Navbar />

        <div className="container gym-feature py-5">
          <div className="text-center mb-5">
            <h4 className="text-primary font-weight-bold">Class Timetable</h4>
            <h4 className="display-4 font-weight-bold">
              Working Hours and Class Time
            </h4>
          </div>

          <div className="table-responsive">
            <table className="table table-bordered table-lg m-0 text-center">
              <thead className="bg-secondary text-white">
                <tr>
                  <th>Time</th>
                  {days.map((day) => (
                    <th key={day}>{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {times.map((time) => (
                  <tr key={time}>
                    <th className="bg-secondary text-white align-middle">{time}</th>
                    {days.map((day) => (
                      <ClassCell key={day} day={day} time={time} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal */}
      <div
        className="modal fade"
        id="updateModal"
        tabIndex="-1"
        aria-labelledby="updateModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {selectedClass ? "Update Class" : "Add New Class"}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" />
            </div>
            <div className="modal-body">
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Class Name"
                value={classname}
                onChange={(e) => setClassname(e.target.value)}
              />
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Trainer Name"
                value={trainer}
                onChange={(e) => setTrainer(e.target.value)}
              />
              <input type="text" className="form-control mb-2" value={day} readOnly />
              <input type="text" className="form-control" value={time} readOnly />
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button type="button" className="btn btn-primary" onClick={handleUpdate}>
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Show_classes;
