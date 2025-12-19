import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'
import  { useEffect, useState } from "react";

const Classes = () => {
    const [classes, setClasses] = useState([]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await fetch("http://localhost:4000/admin/getclasses");
        const data = await res.json();
         console.log("Fetched data:", data);
        setClasses(data);
      } catch (err) {
        console.error("Error fetching classes:", err);
      }
    };
    fetchClasses();
  }, []);
   // 🧠 Create a list of days to render table columns
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  // 🧠 Group classes by their time
  const groupedByTime = {};
  classes.forEach((cls) => {
    if (!groupedByTime[cls.time]) groupedByTime[cls.time] = {};
    groupedByTime[cls.time][cls.day] = cls;
  });

  return (
    <div>
        <Navbar/>
     {/* Page Header Start */}
<div className="container-fluid page-header mb-5">
  <div className="d-flex flex-column align-items-center justify-content-center pt-0 pt-lg-5" style={{minHeight: 400}}>
    <h4 className="display-4 mb-3 mt-0 mt-lg-5 text-white text-uppercase font-weight-bold">Gym Classes</h4>
    <div className="d-inline-flex">
      <p className="m-0 text-white"><a className="text-white" href>Home</a></p>
      <p className="m-0 text-white px-2">/</p>
      <p className="m-0 text-white">Gym Classes</p>
    </div>
  </div>
</div>
{/* Page Header End */}

  {/* Gym Class Start */}
  <div className="container gym-class mb-5" style={{marginTop: 90}}>
    <div className="row px-3">
      <div className="col-md-6 p-0">
        <div className="gym-class-box d-flex flex-column align-items-end justify-content-center bg-primary text-right text-white py-5 px-5">
          <i className="flaticon-six-pack" />
          <h3 className="display-4 mb-3 text-white font-weight-bold">Body Building</h3>
          <p>
            Lorem justo tempor sit aliquyam invidunt, amet vero ea dolor ipsum ut diam sit dolores, dolor
            sit eos sea sanctus erat lorem nonumy sanctus takimata. Kasd amet sit sadipscing at..
          </p>
          <a href className="btn btn-lg btn-outline-light mt-4 px-4">Join Now</a>
        </div>
      </div>
      <div className="col-md-6 p-0">
        <div className="gym-class-box d-flex flex-column align-items-start justify-content-center bg-secondary text-left text-white py-5 px-5">
          <i className="flaticon-bodybuilding" />
          <h3 className="display-4 mb-3 text-white font-weight-bold">Muscle Building</h3>
          <p>
            Lorem justo tempor sit aliquyam invidunt, amet vero ea dolor ipsum ut diam sit dolores, dolor
            sit eos sea sanctus erat lorem nonumy sanctus takimata. Kasd amet sit sadipscing at..
          </p>
          <a href className="btn btn-lg btn-outline-light mt-4 px-4">Join Now</a>
        </div>
      </div>
    </div>
  </div>
  {/* Gym Class End */}
  {/* Class Timetable Start */}
     {/* Class Timetable Start */}
      <div className="container gym-feature py-5">
        <div className="d-flex flex-column text-center mb-5">
          <h4 className="text-primary font-weight-bold">Class Timetable</h4>
          <h4 className="display-4 font-weight-bold">Working Hours and Class Time</h4>
        </div>

        <div className="tab-class">
          <div className="tab-content">
            <div id="class-all" className="container tab-pane p-0 active">
              <div className="table-responsive">
                <table className="table table-bordered table-lg m-0">
                  <thead className="bg-secondary text-white text-center">
                    <tr>
                      <th>Time</th>
                      {days.map((day) => (
                        <th key={day}>{day}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-center">
                    {Object.keys(groupedByTime).map((time, index) => (
                      <tr key={index}>
                        <th className="bg-secondary text-white align-middle">{time}</th>
                        {days.map((day) => (
                          <td key={day}>
                            {groupedByTime[time][day] ? (
                              <>
                                <strong>{groupedByTime[time][day].classname}</strong>
                                <br />
                                <small>{groupedByTime[time][day].trainer}</small>
                              </>
                            ) : (
                              "-"
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Class Timetable End */}
      {/* Class Timetable End */}
  {/* BMI Calculation Start */}
  <div className="container-fluid position-relative bmi mt-5" style={{marginBottom: 90}}>
    <div className="container">
      <div className="row px-3 align-items-center">
        <div className="col-md-6">
          <div className="pr-md-3 d-none d-md-block">
            <h4 className="text-primary">Body Mass Index </h4>
            <h4 className="display-4 text-white font-weight-bold mb-4">Whate is BMI?</h4>
            <p className="m-0 text-white">Vero elitr lorem magna justo magna justo at justo est ipsum sed clita lorem dolor ipsum sed. Lorem sea lorem vero. Sanct dolor clita clita rebum kasd magna erat diam</p>
          </div>
        </div>
        <div className="col-md-6 bg-secondary py-5">
          <div className="py-5 px-3">
            <h1 className="mb-4 text-white">Calculate your BMI</h1>
            <form>
              <div className="form-row">
                <div className="col form-group">
                  <input type="text" className="form-control form-control-lg bg-dark text-white" placeholder="Weight (KG)" />
                </div>
                <div className="col form-group">
                  <input type="text" className="form-control form-control-lg bg-dark text-white" placeholder="Height (CM)" />
                </div>
              </div>
              <div className="form-row">
                <div className="col form-group">
                  <input type="text" className="form-control form-control-lg bg-dark text-white" placeholder="Age" />
                </div>
                <div className="col form-group">
                  <select className="custom-select custom-select-lg bg-dark text-muted">
                    <option>Gender</option>
                    <option>Mal</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="col">
                  <input type="button" className="btn btn-lg btn-block btn-dark border-light" defaultValue="Calculate Now" />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* BMI Calculation End */}
  <Footer/>
</div>

  )
}

export default Classes