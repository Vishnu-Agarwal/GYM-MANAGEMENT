import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Show_trainer = () => {
  const navigate=useNavigate()
  const [trainers, setTrainers] = useState([]);

  // Fetch trainers from backend using fetch API
  useEffect(() => {
    fetch("http://localhost:4000/admin/gettrainer")
      .then((res) => res.json())
      .then((data) => setTrainers(data))
      .catch((err) => console.error("Error fetching trainers:", err));
  }, []);

const handledelete = async (id) => {
  let result = await fetch(`http://localhost:4000/admin/trainerdelete/${id}`, {
    method: "DELETE",
  });
  result = await result.json();
    if (result.deletedCount > 0) {
    setTrainers((prev) => prev.filter((trainer) => trainer._id !== id));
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
                    <h6>Trainers List</h6>
                  </div>
                  <div className="card-body px-0 pt-0 pb-2">
                    <div className="table-responsive p-0">
                      <table className="table align-items-center mb-0">
                        <thead>
                          <tr>
                            <th>Username</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Education</th>
                            <th>Description</th>
                             <th>Delete</th>
                             <th>updated
                               
                             </th>
                             
                          </tr>
                        </thead>
                        <tbody>
                          {trainers.map((trainer) => (
                            <tr key={trainer._id}>
                              <td>{trainer.username}</td>
                              <td>{trainer.age}</td>
                              <td>{trainer.gender}</td>
                              <td>{trainer.education}</td>
                              <td>{trainer.description}</td>
                              {/* <td><button onClick={handledelete(trainer._id)}>Delete</button></td> */}
                      <td>
  <button onClick={() => handledelete(trainer._id)}>Delete</button>

</td>
 <td><button onClick={()=>navigate(`/updatetrainer/${trainer._id}`)}>updated</button></td>


                            </tr>
                          ))}
                          {trainers.length === 0 && (
                            <tr>
                              <td colSpan="5" className="text-center">
                                No trainers found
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

export default Show_trainer;
