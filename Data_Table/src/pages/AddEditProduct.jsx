import { useEffect, useState } from "react";
import { addProduct, getProduct, updateProduct } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";


export default function AddEditProduct() {
const [product, setProduct] = useState({ title: "", description: "", price: "", category: "men", image: "" });
const { id } = useParams();
const navigate = useNavigate();


useEffect(() => {
if (id) {
getProduct(id).then(res => setProduct(res.data));
}
}, [id]);


const handleSubmit = (e) => {
e.preventDefault();
id ? updateProduct(id, product) : addProduct(product);
navigate("/admin");
};


return (
<form onSubmit={handleSubmit} className="form">
<input placeholder="Title" value={product.title} onChange={e => setProduct({ ...product, title: e.target.value })} />
<input placeholder="Description" value={product.description} onChange={e => setProduct({ ...product, description: e.target.value })} />
<input placeholder="Price" value={product.price} onChange={e => setProduct({ ...product, price: e.target.value })} />
<input placeholder="Image URL" value={product.image} onChange={e => setProduct({ ...product, image: e.target.value })} />
<select value={product.category} onChange={e => setProduct({ ...product, category: e.target.value })}>
<option value="men">Men</option>
<option value="women">Women</option>
<option value="kids">Kids</option>
</select>
<button>{id ? "Update" : "Add"} Product</button>
</form>
);
}