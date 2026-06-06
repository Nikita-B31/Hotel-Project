import React, { useEffect, useState } from 'react';

function Navbar() {
  const [user, setUser] = useState(null);

  // Load user info from localStorage once
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    setUser(storedUser);
  }, []);

  // Logout function
  const logout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    window.location.href = '/'; // Redirect to home page
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <a className="navbar-brand" href="/">Shriaansh Rooms</a>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ml-auto mr-5">
            {user ? (
              <li className="nav-item dropdown">
                <button
                  className="btn btn-secondary dropdown-toggle"
                  type="button"
                  id="dropdownMenuButton"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                 Welcome {user.name}
                </button>
                <div className="dropdown-menu dropdown-menu-right" aria-labelledby="dropdownMenuButton">
                  <a className="dropdown-item" href="/bookings">Bookings</a>
                  <button className="dropdown-item" onClick={logout}>Logout</button>
                </div>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <a className="nav-link" href="/register">Register</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/login">Login</a>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
