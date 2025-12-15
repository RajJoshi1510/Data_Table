import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../services/api";
import ProductTable from "../components/ProductTable";
import { useNavigate } from "react-router-dom";


export default function Admin() {
const [products, setProducts] = useState([]);
const navigate = useNavigate();


const loadProducts = () => {
getProducts().then(res => setProducts(res.data));
};


useEffect(loadProducts, []);


return (
<>
<button onClick={() => navigate('/add')}>Add Product</button>
<ProductTable
products={products}
onEdit={(id) => navigate(`/edit/${id}`)}
onDelete={(id) => deleteProduct(id).then(loadProducts)}
/>
</>
);
}