const formatPrice = (price) =>
  price.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 })

function ProductItem({ product, isAdmin, onDelete }) {
  return (
    <li className="product-item">
      <div className="product-info">
        <span className="product-name">{product.name}</span>
        <span className="product-category">{product.category}</span>
      </div>
      <span className="product-price">{formatPrice(product.price)}</span>
      {isAdmin && (
        <button type="button" className="btn-delete" onClick={() => onDelete(product.id)}>
          Delete
        </button>
      )}
    </li>
  )
}

export default ProductItem
