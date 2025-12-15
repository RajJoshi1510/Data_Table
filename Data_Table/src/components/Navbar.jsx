import { Link } from "react-router-dom";


export default function Navbar({ setSearch }) {
return (
<nav className="navbar">
<h2>ShopX</h2>
<input placeholder="Search products" onChange={e => setSearch(e.target.value)} />
<div>
<Link to="/">Home</Link>
<Link to="/admin">Admin</Link>
</div>
</nav>
);
}