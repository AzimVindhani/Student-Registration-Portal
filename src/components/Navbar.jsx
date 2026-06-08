import { NavLink } from "react-router-dom";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/register", label: "Registration" },
  { path: "/students", label: "Student List" },
  { path: "/contact", label: "Contact" }
];

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <NavLink className="brand" to="/">
          Student Portal
        </NavLink>
        <div className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
