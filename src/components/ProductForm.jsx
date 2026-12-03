import { useState } from 'react'
import { ALL } from '../utils/filterProducts'

const EMPTY = { name: '', price: '', category: '' }

function validate({ name, price, category }) {
  if (!name.trim()) return 'Name is required'
  if (!(Number(price) > 0)) return 'Price must be greater than 0'
  if (!category.trim()) return 'Category is required'
  if (category.trim().toLowerCase() === ALL.toLowerCase())
    return `"${ALL}" is reserved, please choose another category`
  return ''
}

function ProductForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = validate(form)
    setError(message)
    if (message) return
    onAdd({ name: form.name.trim(), price: Number(form.price), category: form.category.trim() })
    setForm(EMPTY)
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      <h2>Add product</h2>
      <div className="form-fields">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
        <label>
          Price
          <input name="price" type="number" min="0" value={form.price} onChange={handleChange} />
        </label>
        <label>
          Category
          <input name="category" value={form.category} onChange={handleChange} />
        </label>
        <button type="submit" className="btn-add">Add product</button>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  )
}

export default ProductForm
