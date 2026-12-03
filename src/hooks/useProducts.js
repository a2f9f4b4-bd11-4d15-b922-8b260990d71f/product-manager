import { useCallback, useEffect, useState } from 'react'
import seed from '../data/products.json'

export function useProducts() {
  const [products, setProducts] = useState(seed)

  useEffect(() => {
    console.log('[Products changed]', products)
  }, [products])

  const addProduct = useCallback(({ name, price, category }) => {
    setProducts((prev) => {
      const nextId = Math.max(0, ...prev.map((p) => p.id)) + 1
      return [...prev, { id: nextId, name, price: Number(price), category }]
    })
  }, [])

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  return { products, addProduct, deleteProduct }
}
