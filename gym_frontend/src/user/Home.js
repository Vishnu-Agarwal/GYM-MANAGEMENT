import React, { useEffect, useState } from "react";
import Navbar from './Navbar'
import Footer from './Footer'
import '../App.css'

const Home = () => {
   const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState("");
   const [classes, setClasses] = useState([]);
     const calculateBMI = () => {
    if (!weight || !height) {
      setMessage("Please enter both weight and height!");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) setMessage("Underweight");
    else if (bmiValue >= 18.5 && bmiValue < 24.9) setMessage("Normal weight");
    else if (bmiValue >= 25 && bmiValue < 29.9) setMessage("Overweight");
    else setMessage("Obesity");
  };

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
    <>
  
        <div >
            <Navbar/>

  {/* Carousel Start */}
  <div className="container-fluid p-0">
    <div id="blog-carousel" className="carousel slide" data-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img className="w-100" src="img/carousel-1.jpg" alt="Image" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
            <h3 className="text-primary text-capitalize m-0">Gym &amp; Fitness Center</h3>
            <h2 className="display-2 m-0 mt-2 mt-md-4 text-white font-weight-bold text-capitalize">Best Gym In Town</h2>
            <a href="/fess" className="btn btn-lg btn-outline-light mt-3 mt-md-5 py-md-3 px-md-5">Join Us Now</a>
          </div>
        </div>
        <div className="carousel-item">
          <img className="w-100" src="img/carousel-2.jpg" alt="Image" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
            <h3 className="text-primary text-capitalize m-0">Gym &amp; Fitness Center</h3>
            <h2 className="display-2 m-0 mt-2 mt-md-4 text-white font-weight-bold text-capitalize">Get Body In Shape</h2>
            <a href="/fess" className="btn btn-lg btn-outline-light mt-3 mt-md-5 py-md-3 px-md-5">Join Us Now</a>
          </div>
        </div>
      </div>
      <a className="carousel-control-prev" href="#blog-carousel" data-slide="prev">
        <span className="carousel-control-prev-icon" />
      </a>
      <a className="carousel-control-next" href="#blog-carousel" data-slide="next">
        <span className="carousel-control-next-icon" />
      </a>
    </div>
  </div>
  {/* Carousel End */}
  {/* Gym Class Start */}
  <div className="container gym-class mb-5">
    <div className="row px-3">
      <div className="col-md-6 p-0">
        <div className="gym-class-box d-flex flex-column align-items-end justify-content-center bg-primary text-right text-white py-5 px-5">
          <i className="flaticon-six-pack" />
          <h3 className="display-4 mb-3 text-white font-weight-bold">Body Building</h3>
          <p>
            Lorem justo tempor sit aliquyam invidunt, amet vero ea dolor ipsum ut diam sit dolores, dolor
            sit eos sea sanctus erat lorem nonumy sanctus takimata. Kasd amet sit sadipscing at..
          </p>
          <a href="/fess" className="btn btn-lg btn-outline-light mt-4 px-4">Join Now</a>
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
  {/* About Start */}
  <div className="container py-5">
    <div className="row align-items-center">
      <div className="col-lg-6">
        <img className="img-fluid mb-4 mb-lg-0" src="img/about.jpg" alt="Image" />
      </div>
      <div className="col-lg-6">
        <h2 className="display-4 font-weight-bold mb-4">10 Years Experience</h2>
        <p>Labore vero lorem eos sed aliquy ipsum aliquy sed. Vero dolore dolore takima ipsum lorem rebum</p>
        <div className="row py-2">
          <div className="col-sm-6">
            <i className="flaticon-barbell display-2 text-primary" />
            <h4 className="font-weight-bold">Certified GYM Center</h4>
            <p>Ipsum sanctu dolor ipsum dolore sit et kasd duo</p>
          </div>
          <div className="col-sm-6">
            <i className="flaticon-medal display-2 text-primary" />
            <h4 className="font-weight-bold">Award Winning</h4>
            <p>Ipsum sanctu dolor ipsum dolore sit et kasd duo</p>
          </div>
        </div>
        <a href className="btn btn-lg px-4 btn-outline-primary">Learn More</a>
      </div>
    </div>
  </div>
  {/* About End */}
  {/* Features Start */}
  <div className="container-fluid my-5">
    <div className="row">
      <div className="col-lg-4 p-0">
        <div className="d-flex align-items-center bg-secondary text-white px-5" style={{minHeight: 300}}>
          <i className="flaticon-training display-3 text-primary mr-3" />
          <div className>
            <h2 className="text-white mb-3">Progression</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu suscipit orci velit id libero
            </p>
          </div>
        </div>
      </div>
      <div className="col-lg-4 p-0">
        <div className="d-flex align-items-center bg-primary text-white px-5" style={{minHeight: 300}}>
          <i className="flaticon-weightlifting display-3 text-secondary mr-3" />
          <div className>
            <h2 className="text-white mb-3">Workout</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu suscipit orci velit id libero
            </p>
          </div>
        </div>
      </div>
      <div className="col-lg-4 p-0">
        <div className="d-flex align-items-center bg-secondary text-white px-5" style={{minHeight: 300}}>
          <i className="flaticon-treadmill display-3 text-primary mr-3" />
          <div className>
            <h2 className="text-white mb-3">Nutrition</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu suscipit orci velit id libero
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Features End */}
  {/* GYM Feature Start */}
  <div className="container feature pt-5">
    <div className="d-flex flex-column text-center mb-5">
      <h4 className="text-primary font-weight-bold">Why Choose Us?</h4>
      <h4 className="display-4 font-weight-bold">Benifits of Joining Our GYM</h4>
    </div>
    <div className="row">
      <div className="col-md-6 mb-5">
        <div className="row align-items-center">
          <div className="col-sm-5">
            <img className="img-fluid mb-3 mb-sm-0" src="img/feature-1.jpg" alt="Image" />
            <i className="flaticon-barbell" />
          </div>
          <div className="col-sm-7">
            <h4 className="font-weight-bold">Videos Instruction</h4>
            <p>Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea et et lorem dolor sed est sit invidunt, dolore tempor diam ipsum takima  erat tempor</p>
          </div>
        </div>
      </div>
      <div className="col-md-6 mb-5">
        <div className="row align-items-center">
          <div className="col-sm-5">
            <img className="img-fluid mb-3 mb-sm-0" src="img/feature-2.jpg" alt="Image" />
            <i className="flaticon-training" />
          </div>
          <div className="col-sm-7">
            <h4 className="font-weight-bold">Training Calendar</h4>
            <p>Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea et et lorem dolor sed est sit invidunt, dolore tempor diam ipsum takima  erat tempor</p>
          </div>
        </div>
      </div>
      <div className="col-md-6 mb-5">
        <div className="row align-items-center">
          <div className="col-sm-5">
            <img className="img-fluid mb-3 mb-sm-0" src="img/feature-3.jpg" alt="Image" />
            <i className="flaticon-trends" />
          </div>
          <div className="col-sm-7">
            <h4 className="font-weight-bold">Free Apps &amp; WiFi</h4>
            <p>Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea et et lorem dolor sed est sit invidunt, dolore tempor diam ipsum takima  erat tempor</p>
          </div>
        </div>
      </div>
      <div className="col-md-6 mb-5">
        <div className="row align-items-center">
          <div className="col-sm-5">
            <img className="img-fluid mb-3 mb-sm-0" src="img/feature-4.jpg" alt="Image" />
            <i className="flaticon-support" />
          </div>
          <div className="col-sm-7">
            <h4 className="font-weight-bold">Community Support</h4>
            <p>Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea et et lorem dolor sed est sit invidunt, dolore tempor diam ipsum takima  erat tempor</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* GYM Feature End */}
  {/* Subscribe Start */}
  <div className="subscribe container-fluid my-5 py-5 text-center">
    <h4 className="display-4 text-white font-weight-bold mt-5 mb-3">Subscribe Our Newsletter</h4>
    <p className="text-white mb-4">Subscribe and get Our latest article in your inbox</p>
    <form className="form-inline justify-content-center mb-5">
      <div className="input-group">
        <input type="text" className="form-control-lg" placeholder="Your Email" />
        <div className="input-group-append">
          <button className="btn btn-primary" type="submit">Subscribe</button>
        </div>
      </div>
    </form>
  </div>
  {/* Subscribe End */}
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
 {/* BMI Calculation Start */}
      <div className="container-fluid position-relative bmi my-5">
        <div className="container">
          <div className="row px-3 align-items-center">
            <div className="col-md-6">
              <div className="pr-md-3 d-none d-md-block">
                <h4 className="text-primary">Body Mass Index </h4>
                <h4 className="display-4 text-white font-weight-bold mb-4">
                  What is BMI?
                </h4>
                <p className="m-0 text-white">
                  Vero elitr lorem magna justo magna justo at justo est ipsum sed clita lorem dolor ipsum sed. 
                  Lorem sea lorem vero. Sanct dolor clita clita rebum kasd magna erat diam
                </p>
              </div>
            </div>

            <div className="col-md-6 bg-secondary py-5">
              <div className="py-5 px-3">
                <h1 className="mb-4 text-white">Calculate your BMI</h1>
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="form-row">
                    <div className="col form-group">
                      <input
                        type="number"
                        className="form-control form-control-lg bg-dark text-white"
                        placeholder="Weight (KG)"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                      />
                    </div>
                    <div className="col form-group">
                      <input
                        type="number"
                        className="form-control form-control-lg bg-dark text-white"
                        placeholder="Height (CM)"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="col form-group">
                      <input
                        type="number"
                        className="form-control form-control-lg bg-dark text-white"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                      />
                    </div>
                    <div className="col form-group">
                      <select
                        className="custom-select custom-select-lg bg-dark text-muted"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                      >
                        <option value="">Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="col">
                      <input
                        type="button"
                        onClick={calculateBMI}
                        className="btn btn-lg btn-block btn-dark border-light"
                        value="Calculate Now"
                      />
                    </div>
                  </div>
                </form>

                {bmi && (
                  <div className="mt-4 text-center text-white">
                    <h4>Your BMI: {bmi}</h4>
                    <p>{message}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* BMI Calculation End */}
  {/* BMI Calculation End */}
  {/* Team Start */}
  <div className="container pt-5 team">
    <div className="d-flex flex-column text-center mb-5">
      <h4 className="text-primary font-weight-bold">Our Trainers</h4>
      <h4 className="display-4 font-weight-bold">Meet Our Expert Trainers</h4>
    </div>
    <div className="row">
      <div className="col-lg-3 col-md-6 mb-5">
        <div className="card border-0 bg-secondary text-center text-white">
          <img className="card-img-top" src="img/team-1.jpg" alt />
          <div className="card-social d-flex align-items-center justify-content-center">
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-twitter" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-facebook-f" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-linkedin-in" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-instagram" /></a>
          </div>
          <div className="card-body bg-secondary">
            <h4 className="card-title text-primary">Trainer Name</h4>
            <p className="card-text">Trainer</p>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 mb-5">
        <div className="card border-0 bg-secondary text-center text-white">
          <img className="card-img-top" src="img/team-2.jpg" alt />
          <div className="card-social d-flex align-items-center justify-content-center">
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-twitter" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-facebook-f" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-linkedin-in" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-instagram" /></a>
          </div>
          <div className="card-body bg-secondary">
            <h4 className="card-title text-primary">Trainer Name</h4>
            <p className="card-text">Trainer</p>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 mb-5">
        <div className="card border-0 bg-secondary text-center text-white">
          <img className="card-img-top" src="img/team-3.jpg" alt />
          <div className="card-social d-flex align-items-center justify-content-center">
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-twitter" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-facebook-f" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-linkedin-in" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-instagram" /></a>
          </div>
          <div className="card-body bg-secondary">
            <h4 className="card-title text-primary">Trainer Name</h4>
            <p className="card-text">Trainer</p>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 mb-5">
        <div className="card border-0 bg-secondary text-center text-white">
          <img className="card-img-top" src="img/team-4.jpg" alt />
          <div className="card-social d-flex align-items-center justify-content-center">
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-twitter" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-facebook-f" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-linkedin-in" /></a>
            <a className="btn btn-outline-light rounded-circle text-center mr-2 px-0" style={{width: 40, height: 40}} href="#"><i className="fab fa-instagram" /></a>
          </div>
          <div className="card-body bg-secondary">
            <h4 className="card-title text-primary">Trainer Name</h4>
            <p className="card-text">Trainer</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Team End */}
  {/* Testimonial Start */}
<div className="container-fluid position-relative testimonial my-5">
  {/* Background Image */}
  <div
    className="testimonial-bg"
    style={{
      position: "absolute",
      top: 0,
      right: 0,
      width: "50%",
      height: "100%",
      backgroundImage: "url('/img/carousel-2.jpg')",
      backgroundPosition: "center",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      zIndex: -1,
      filter: "brightness(0.5)" // optional dark overlay
    }}
  ></div>

  <div className="container">
    <div className="row px-3 align-items-center">
      {/* Carousel Column */}
      <div className="col-md-6 bg-secondary">
        <div className="d-flex align-items-center px-3" style={{ minHeight: 450 }}>
          <div id="carouselId" className="carousel slide" data-ride="carousel">
            <ol className="carousel-indicators">
              <li data-target="#carouselId" data-slide-to={0} className="active" />
              <li data-target="#carouselId" data-slide-to={1} />
              <li data-target="#carouselId" data-slide-to={2} />
            </ol>
            <div className="carousel-inner" role="listbox">
              {/* Slide 1 */}
              <div className="carousel-item active">
                <div className="d-flex align-items-center mb-4 text-white">
                  <img width={80} height={80} className="rounded-circle bg-dark p-2" src="/img/testimonial-1.jpg" alt="Client 1" />
                  <div className="pl-4">
                    <h4 className="text-primary">Client Name</h4>
                    <p className="m-0">Profession</p>
                  </div>
                </div>
                <div className="testimonial-text position-relative border bg-dark text-white mb-5 p-4">
                  Sed ea amet kasd elitr stet nonumy, stet rebum et ipsum est duo elitr eirmod clita lorem.
                </div>
              </div>

              {/* Slide 2 */}
              <div className="carousel-item">
                <div className="d-flex align-items-center mb-4 text-white">
                  <img width={80} height={80} className="rounded-circle bg-dark p-2" src="/img/testimonial-2.jpg" alt="Client 2" />
                  <div className="pl-4">
                    <h4 className="text-primary">Client Name</h4>
                    <p className="m-0">Profession</p>
                  </div>
                </div>
                <div className="testimonial-text position-relative border bg-dark text-white mb-5 p-4">
                  Sed ea amet kasd elitr stet nonumy, stet rebum et ipsum est duo elitr eirmod clita lorem.
                </div>
              </div>

              {/* Slide 3 */}
              <div className="carousel-item">
                <div className="d-flex align-items-center mb-4 text-white">
                  <img width={80} height={80} className="rounded-circle bg-dark p-2" src="/img/testimonial-3.jpg" alt="Client 3" />
                  <div className="pl-4">
                    <h4 className="text-primary">Client Name</h4>
                    <p className="m-0">Profession</p>
                  </div>
                </div>
                <div className="testimonial-text position-relative border bg-dark text-white mb-5 p-4">
                  Sed ea amet kasd elitr stet nonumy, stet rebum et ipsum est duo elitr eirmod clita lorem.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Text Column */}
      <div className="col-md-6">
        <div className="pl-md-3 d-none d-md-block">
          <h4 className="text-primary">Testimonial</h4>
          <h4 className="display-4 mb-4 text-white font-weight-bold">What Our Clients Say?</h4>
          <p className="m-0 text-white">
            Vero elitr lorem magna justo magna justo at justo est ipsum sed clita lorem dolor ipsum sed.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

  {/* Testimonial End */}
  {/* Blog Start */}
  <div className="container pt-5">
    <div className="d-flex flex-column text-center mb-5">
      <h4 className="text-primary font-weight-bold">Our Blog</h4>
      <h4 className="display-4 font-weight-bold">Latest Article From Blog</h4>
    </div>
    <div className="row">
      <div className="col-lg-6 mb-5 blog-item">
        <img className="img-fluid mb-4" src="img/blog-1.jpg" alt="Image" />
        <div className="d-flex align-items-center mb-4">
          <div className="d-flex flex-column align-items-center justify-content-center rounded-circle bg-primary text-white" style={{width: 80, height: 80}}>
            <small>01</small>
            <strong className="text-uppercase m-0 text-white">Jan</strong>
            <small>2045</small>
          </div>
          <div className="pl-3">
            <h3 className="font-weight-bold">Lorem ipsum dolor sit amet</h3>
            <div className="d-flex">
              <small className="mr-2 text-muted"><i className="fa fa-user" /> Admin</small>
              <small className="mr-2 text-muted"><i className="fa fa-folder" /> Web Design</small>
              <small className="mr-2 text-muted"><i className="fa fa-comments" /> 15 Comments</small>
            </div>
          </div>
        </div>
        <p>Eos kasd et sea labore. Et sed amet magna elitr amet, stet et amet erat nonumy labore lorem ut eos, sed ut at tempor diam no. Kasd sit ea amet lorem et sea, ipsum sed dolor dolores sed dolore eirmod vero dolor sed kasd accusam</p>
        <a className="btn btn-outline-primary mt-2 px-3" href>Read More <i className="fa fa-angle-right" /></a>
      </div>
      <div className="col-lg-6 mb-5 blog-item">
        <img className="img-fluid mb-4" src="img/blog-2.jpg" alt="Image" />
        <div className="d-flex align-items-center mb-4">
          <div className="d-flex flex-column align-items-center justify-content-center rounded-circle bg-primary text-white" style={{width: 80, height: 80}}>
            <small>01</small>
            <strong className="text-uppercase m-0 text-white">Jan</strong>
            <small>2045</small>
          </div>
          <div className="pl-3">
            <h3 className="font-weight-bold">Lorem ipsum dolor sit amet</h3>
            <div className="d-flex">
              <small className="mr-2 text-muted"><i className="fa fa-user" /> Admin</small>
              <small className="mr-2 text-muted"><i className="fa fa-folder" /> Web Design</small>
              <small className="mr-2 text-muted"><i className="fa fa-comments" /> 15 Comments</small>
            </div>
          </div>
        </div>
        <p>Eos kasd et sea labore. Et sed amet magna elitr amet, stet et amet erat nonumy labore lorem ut eos, sed ut at tempor diam no. Kasd sit ea amet lorem et sea, ipsum sed dolor dolores sed dolore eirmod vero dolor sed kasd accusam</p>
        <a className="btn btn-outline-primary mt-2 px-3" href>Read More <i className="fa fa-angle-right" /></a>
      </div>
    </div>
  </div>
  {/* Blog End */}

</div>
<Footer/>

    </>
  )
}

export default Home