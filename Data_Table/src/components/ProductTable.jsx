export default function ProductTable({ products, onEdit, onDelete }) {
return (
<table>
<thead>
<tr>
<th>Title</th>
<th>Category</th>
<th>Price</th>
<th>Action</th>
</tr>
</thead>
<tbody>
{products.map(p => (
<tr key={p.id}>
<td>{p.title}</td>
<td>{p.category}</td>
<td>₹{p.price}</td>
<td>
<button onClick={() => onEdit(p.id)}>Edit</button>
<button onClick={() => onDelete(p.id)}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
);
}