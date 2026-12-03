import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'
import { useProducts } from './hooks/useProducts'
import { ALL, filterProducts, getCategories } from './utils/filterProducts'

const PAGE_TITLE = 'K24DTCN493-NguyenDanhThai'

function App() {
  const { products, addProduct, deleteProduct } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(ALL)
  const [role, setRole] = useState('user')

  const isAdmin = role === 'admin'
  const categories = getCategories(products)
  // If the selected category no longer exists (its last product was deleted), fall back to "All".
  const activeCategory = categories.includes(category) ? category : ALL
  const visibleProducts = filterProducts(products, search, activeCategory)

  useEffect(() => {
    document.title = PAGE_TITLE
  }, [])

  return (
    <div className="app">
      <Header role={role} onRoleChange={setRole} />

      <section className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories} value={activeCategory} onChange={setCategory} />
      </section>

      {isAdmin && <ProductForm onAdd={addProduct} />}

      <p className="count">
        Showing {visibleProducts.length} of {products.length} products
      </p>
      <ProductList products={visibleProducts} isAdmin={isAdmin} onDelete={deleteProduct} />
    </div>
  )
}

export default App
