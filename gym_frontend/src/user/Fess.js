import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Fess = () => {
  return (
    <div>
      <Navbar />
      <div>
        {/* Page Header Start */}
        <div className="container-fluid page-header mb-5">
          <div
            className="d-flex flex-column align-items-center justify-content-center pt-0 pt-lg-5"
            style={{ minHeight: 400 }}
          >
            <h4 className="display-4 mb-3 mt-0 mt-lg-5 text-white text-uppercase font-weight-bold">
              Our Plans
            </h4>
            <div className="d-inline-flex">
              <p className="m-0 text-white">
                <a className="text-white" href="/">
                  Home
                </a>
              </p>
              <p className="m-0 text-white px-2">/</p>
              <p className="m-0 text-white">Fees</p>
            </div>
          </div>
        </div>
        {/* Page Header End */}

        {/* Pricing Start */}
        <div className="container pt-5">
          <div className="d-flex flex-column text-center mb-5">
            <h4 className="text-primary font-weight-bold">Our Pricing</h4>
            <h4 className="display-4 font-weight-bold">
              Choose Your Membership Plan
            </h4>
          </div>
          <div className="row">
            {/* Plan 1 */}
            <div className="col-lg-4 mb-5">
              <div className="card border-0 shadow-sm text-center p-4 h-100">
                <h3 className="font-weight-bold">1 Month</h3>
                <h4 className="text-primary font-weight-bold">₹500</h4>
                <ul className="list-unstyled my-3">
                  <li>✔ Access to all equipment</li>
                  <li>✔ Free water</li>
                  <li>✔ Flexible timings</li>
                </ul>
                <a
                  href="#"
                  className="btn btn-outline-primary px-4 mt-auto align-self-center"
                >
                  Join Now
                </a>
              </div>
            </div>

            {/* Plan 2 */}
            <div className="col-lg-4 mb-5">
              <div className="card border-0 shadow-lg text-center p-4 h-100 bg-primary text-white">
                <h3 className="font-weight-bold">6 Months</h3>
                <h4 className="font-weight-bold">₹3000</h4>
                <ul className="list-unstyled my-3">
                  <li>✔ Full gym access</li>
                  <li>✔ Group classes</li>
                  <li>✔ Trainer guidance</li>
                </ul>
                <a
                  href="#"
                  className="btn btn-light px-4 mt-auto align-self-center"
                >
                  Join Now
                </a>
              </div>
            </div>

            {/* Plan 3 */}
            <div className="col-lg-4 mb-5">
              <div className="card border-0 shadow-sm text-center p-4 h-100">
                <h3 className="font-weight-bold">1 Year</h3>
                <h4 className="text-primary font-weight-bold">₹6000</h4>
                <ul className="list-unstyled my-3">
                  <li>✔ Unlimited access</li>
                  <li>✔ Personal trainer sessions</li>
                  <li>✔ Nutrition guidance</li>
                </ul>
                <a
                  href="#"
                  className="btn btn-outline-primary px-4 mt-auto align-self-center"
                >
                  Join Now
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* Pricing End */}
      </div>
      <Footer />
    </div>
  );
};

export default Fess;
