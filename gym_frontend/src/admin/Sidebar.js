import React, { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <>
      <aside
        className="sidenav navbar navbar-vertical navbar-expand-xs border-radius-lg fixed-start ms-2 bg-white my-2"
        id="sidenav-main"
      >
        <div className="sidenav-header">
          <i
            className="fas fa-times p-3 cursor-pointer text-dark opacity-5 position-absolute end-0 top-0 d-none d-xl-none"
            aria-hidden="true"
            id="iconSidenav"
          />
          <a
            className="navbar-brand px-4 py-3 m-0"
            href="/dashboard"
           
            rel="noreferrer"
          >
            <img
              src="../assets/img/logo-ct-dark.png"
              className="navbar-brand-img"
              width={26}
              height={26}
              alt="main_logo"
            />
            <span className="ms-1 text-sm text-dark">GYMNAST</span>
          </a>
        </div>

        <hr className="horizontal dark mt-0 mb-2" />

        <div
          className="collapse navbar-collapse w-auto"
          id="sidenav-collapse-main"
        >
          <ul className="navbar-nav">
            {/* Dashboard */}
            <li className="nav-item">
              <Link
                className="nav-link active bg-gradient-dark text-white"
                to="/dashboard"
              >
                <i className="material-symbols-rounded opacity-5">dashboard</i>
                <span className="nav-link-text ms-1">Dashboard</span>
              </Link>
            </li>

            <li className="nav-item">
              <div
                className="nav-link text-dark d-flex justify-content-between align-items-center"
                onClick={() => toggleDropdown("benefit")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <i className="material-symbols-rounded opacity-5">
                    table_view
                  </i>
                  <span className="nav-link-text ms-1">Benifits</span>
                </div>
                <i
                  className={`fas fa-chevron-${
                    openDropdown === "benefit" ? "down" : "right"
                  }`}
                  style={{ fontSize: "12px" }}
                />
              </div>
              {openDropdown === "benefit" && (
                <ul className="navbar-nav ps-4">
                  <li className="nav-item">
                    <Link className="nav-link text-dark" to="/add_benefit">
                      Add Benifits
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link text-dark" to="/show_benefit">
                      Show Benifits
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {/* Timetable Dropdown */}
            <li className="nav-item">
              <div
                className="nav-link text-dark d-flex justify-content-between align-items-center"
                onClick={() => toggleDropdown("timetable")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <i className="material-symbols-rounded opacity-5">
                    table_view
                  </i>
                  <span className="nav-link-text ms-1">Timetable</span>
                </div>
                <i
                  className={`fas fa-chevron-${
                    openDropdown === "timetable" ? "down" : "right"
                  }`}
                  style={{ fontSize: "12px" }}
                />
              </div>
              {openDropdown === "timetable" && (
                <ul className="navbar-nav ps-4">
                  <li className="nav-item">
                    <Link className="nav-link text-dark" to="/show_timetable">
                      Show Timetable
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {/* Trainer Dropdown */}
            <li className="nav-item">
              <div
                className="nav-link text-dark d-flex justify-content-between align-items-center"
                onClick={() => toggleDropdown("trainer")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <i className="material-symbols-rounded opacity-5">
                    table_view
                  </i>
                  <span className="nav-link-text ms-1">Trainer</span>
                </div>
                <i
                  className={`fas fa-chevron-${
                    openDropdown === "trainer" ? "down" : "right"
                  }`}
                  style={{ fontSize: "12px" }}
                />
              </div>
              {openDropdown === "trainer" && (
                <ul className="navbar-nav ps-4">
                  <li className="nav-item">
                    <Link className="nav-link text-dark" to="/add_trainer">
                      Add Trainer
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link text-dark" to="/show_trainer">
                      Show Trainer
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {/* Testimonial Dropdown */}
            <li className="nav-item">
              <div
                className="nav-link text-dark d-flex justify-content-between align-items-center"
                onClick={() => toggleDropdown("testimonial")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <i className="material-symbols-rounded opacity-5">
                    table_view
                  </i>
                  <span className="nav-link-text ms-1">Testimonial</span>
                </div>
                <i
                  className={`fas fa-chevron-${
                    openDropdown === "testimonial" ? "down" : "right"
                  }`}
                  style={{ fontSize: "12px" }}
                />
              </div>
              {openDropdown === "testimonial" && (
                <ul className="navbar-nav ps-4">
                  <li className="nav-item">
                    <Link
                      className="nav-link text-dark"
                      to="/add_testimonial"
                    >
                      Add Testimonial
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link text-dark"
                      to="/show_testimonial"
                    >
                      Show Testimonial
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {/* Blog Dropdown */}
            <li className="nav-item">
              <div
                className="nav-link text-dark d-flex justify-content-between align-items-center"
                onClick={() => toggleDropdown("blog")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <i className="material-symbols-rounded opacity-5">
                    table_view
                  </i>
                  <span className="nav-link-text ms-1">Blog</span>
                </div>
                <i
                  className={`fas fa-chevron-${
                    openDropdown === "blog" ? "down" : "right"
                  }`}
                  style={{ fontSize: "12px" }}
                />
              </div>
              {openDropdown === "blog" && (
                <ul className="navbar-nav ps-4">
                  <li className="nav-item">
                    <Link
                      className="nav-link text-dark"
                      to="/add_blog"
                    >
                      Add Blog
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link text-dark"
                      to="/show_blog"
                    >
                      Show Blog
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {/* Contact_us Dropdown */}
            <li className="nav-item">
              <div
                className="nav-link text-dark d-flex justify-content-between align-items-center"
                onClick={() => toggleDropdown("contact")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <i className="material-symbols-rounded opacity-5">
                    table_view
                  </i>
                  <span className="nav-link-text ms-1">Contact_us</span>
                </div>
                <i
                  className={`fas fa-chevron-${
                    openDropdown === "contact" ? "down" : "right"
                  }`}
                  style={{ fontSize: "12px" }}
                />
              </div>
              {openDropdown === "contact" && (
                <ul className="navbar-nav ps-4">
                  <li className="nav-item">
                    {/* <Link
                      className="nav-link text-dark"
                      to="/edit_contact"
                    >
                      Edit Contact
                    </Link> */}
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link text-dark"
                      to="/show_contact"
                    >
                      Show Contact
                    </Link>
                  </li>
                </ul>
              )}
            </li>
               {/*members Dropdown */}
            <li className="nav-item">
              <div
                className="nav-link text-dark d-flex justify-content-between align-items-center"
                onClick={() => toggleDropdown("members")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <i className="material-symbols-rounded opacity-5">
                    table_view
                  </i>
                  <span className="nav-link-text ms-1">members</span>
                </div>
                <i
                  className={`fas fa-chevron-${
                    openDropdown === "members" ? "down" : "right"
                  }`}
                  style={{ fontSize: "12px" }}
                />
              </div>
              {openDropdown === "members" && (
                <ul className="navbar-nav ps-4">
                  <li className="nav-item">
                    <Link
                      className="nav-link text-dark"
                      to="/add_members"
                    >
                      Add members
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link text-dark"
                      to="/show_members"
                    >
                      Show members
                    </Link>
                  </li>
                </ul>
              )}
            </li>
       
            <li className="nav-item">
              <Link className="nav-link text-dark" to="../pages/sign-up.html">
                <i className="material-symbols-rounded opacity-5">assignment</i>
                <span className="nav-link-text ms-1">Logout</span>
              </Link>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
