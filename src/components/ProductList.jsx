import ProductItem from './ProductItem'

function ProductList({ products, isAdmin, onDelete }) {
  if (products.length === 0) {
    return <p className="empty">No products found</p>
  }
  return (
    <ul className="product-list">
      {products.map((p) => (
        <ProductItem key={p.id} product={p} isAdmin={isAdmin} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default ProductList
