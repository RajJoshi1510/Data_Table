import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";


export default function Home({ search }) {
const [products, setProducts] = useState([]);
const [category, setCategory] = useState("all");


useEffect(() => {
getProducts().then(res => setProducts(res.data));
}, []);


const filtered = products.filter(p =>
(category === "all" || p.category === category) &&
p.title.toLowerCase().includes(search.toLowerCase())
);


return (
<>
<select onChange={e => setCategory(e.target.value)}>
<option value="all">All</option>
<option value="men">Men</option>
<option value="women">Women</option>
<option value="kids">Kids</option>
</select>


<div className="grid">
{filtered.map(p => <ProductCard key={p.id} product={p} />)}
</div>
</>
);
}