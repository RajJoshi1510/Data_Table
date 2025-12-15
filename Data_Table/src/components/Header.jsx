import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">ShopNow</h2>

      <nav>
        <Link to="/">Home</Link>
        <a href="#">Men</a>
        <a href="#">Women</a>
        <a href="#">Kids</a>
      </nav>
    </header>
  );
}

export default Header;
