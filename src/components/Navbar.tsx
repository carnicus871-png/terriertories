import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="navbar-brand" to="/">
        Terriertories 🐾
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/map">Map</Link>
        <Link to="/leaderboard">Leaderboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;
