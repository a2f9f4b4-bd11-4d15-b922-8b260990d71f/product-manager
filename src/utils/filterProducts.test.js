import { filterProducts, getCategories } from './filterProducts'
import seed from '../data/products.json'

const names = (list) => list.map((p) => p.name)

describe('filterProducts', () => {
  it('search is case-insensitive and trimmed', () => {
    expect(names(filterProducts(seed, '  lap ', 'All'))).toEqual(['Laptop'])
  })

  it('filters by category', () => {
    expect(names(filterProducts(seed, '', 'Clothing'))).toEqual(['Shirt'])
  })

  it('combines search and category', () => {
    expect(names(filterProducts(seed, 'p', 'Electronics'))).toEqual(['Laptop', 'Phone'])
    expect(filterProducts(seed, 'phone', 'Clothing')).toEqual([])
  })
})

describe('getCategories', () => {
  it('returns unique categories in first-seen order', () => {
    expect(getCategories(seed)).toEqual(['Electronics', 'Clothing'])
  })
})
