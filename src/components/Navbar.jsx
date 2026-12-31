import React from "react";
import { FaNewspaper } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <div className="container">
        <a className="navbar-brand fw-bold text-primary fs-4" href="/">
          <FaNewspaper className="me-2" />
          News Dashboard
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
