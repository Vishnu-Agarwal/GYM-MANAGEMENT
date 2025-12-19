import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Footer from './Footer'

const Dasboard = () => {
  return (
    <>
      <div className="g-sidenav-show bg-gray-100">
        <Sidebar />

        <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
          {/* Navbar */}
          <Navbar />
          {/* End Navbar */}

          <div className="container-fluid py-2">
            <div className="row">
              <div className="ms-3">
                <h3 className="mb-0 h4 font-weight-bolder">Dashboard</h3>
                <p className="mb-4">
                  Check the sales, value and bounce rate by country.
                </p>
              </div>

              {/* Card 1 */}
              <div className="col-xl-3 col-sm-6 mb-xl-0 mb-4">
                <div className="card">
                  <div className="card-header p-2 ps-3">
                    <div className="d-flex justify-content-between">
                      <div>
                        <p className="text-sm mb-0 text-capitalize">Today's Money</p>
                        <h4 className="mb-0">$53k</h4>
                      </div>
                      <div className="icon icon-md icon-shape bg-gradient-dark shadow-dark shadow text-center border-radius-lg">
                        <i className="material-symbols-rounded opacity-10">weekend</i>
                      </div>
                    </div>
                  </div>
                  <hr className="dark horizontal my-0" />
                  <div className="card-footer p-2 ps-3">
                    <p className="mb-0 text-sm">
                      <span className="text-success font-weight-bolder">+55% </span>
                      than last week
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="col-xl-3 col-sm-6 mb-xl-0 mb-4">
                <div className="card">
                  <div className="card-header p-2 ps-3">
                    <div className="d-flex justify-content-between">
                      <div>
                        <p className="text-sm mb-0 text-capitalize">Today's Users</p>
                        <h4 className="mb-0">2300</h4>
                      </div>
                      <div className="icon icon-md icon-shape bg-gradient-dark shadow-dark shadow text-center border-radius-lg">
                        <i className="material-symbols-rounded opacity-10">person</i>
                      </div>
                    </div>
                  </div>
                  <hr className="dark horizontal my-0" />
                  <div className="card-footer p-2 ps-3">
                    <p className="mb-0 text-sm">
                      <span className="text-success font-weight-bolder">+3% </span>
                      than last month
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="col-xl-3 col-sm-6 mb-xl-0 mb-4">
                <div className="card">
                  <div className="card-header p-2 ps-3">
                    <div className="d-flex justify-content-between">
                      <div>
                        <p className="text-sm mb-0 text-capitalize">Ads Views</p>
                        <h4 className="mb-0">3,462</h4>
                      </div>
                      <div className="icon icon-md icon-shape bg-gradient-dark shadow-dark shadow text-center border-radius-lg">
                        <i className="material-symbols-rounded opacity-10">leaderboard</i>
                      </div>
                    </div>
                  </div>
                  <hr className="dark horizontal my-0" />
                  <div className="card-footer p-2 ps-3">
                    <p className="mb-0 text-sm">
                      <span className="text-danger font-weight-bolder">-2% </span>
                      than yesterday
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4 */}
              <div className="col-xl-3 col-sm-6">
                <div className="card">
                  <div className="card-header p-2 ps-3">
                    <div className="d-flex justify-content-between">
                      <div>
                        <p className="text-sm mb-0 text-capitalize">Sales</p>
                        <h4 className="mb-0">$103,430</h4>
                      </div>
                      <div className="icon icon-md icon-shape bg-gradient-dark shadow-dark shadow text-center border-radius-lg">
                        <i className="material-symbols-rounded opacity-10">weekend</i>
                      </div>
                    </div>
                  </div>
                  <hr className="dark horizontal my-0" />
                  <div className="card-footer p-2 ps-3">
                    <p className="mb-0 text-sm">
                      <span className="text-success font-weight-bolder">+5% </span>
                      than yesterday
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Footer placed outside container */}
          {/* <Footer /> */}
        </main>
      </div>
    </>
  )
}

export default Dasboard
