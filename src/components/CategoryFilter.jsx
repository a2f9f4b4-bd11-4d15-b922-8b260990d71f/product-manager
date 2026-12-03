import { ALL } from '../utils/filterProducts'

function CategoryFilter({ categories, value, onChange }) {
  return (
    <select
      className="category-filter"
      aria-label="Category"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value={ALL}>{ALL}</option>
      {categories.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  )
}

export default CategoryFilter
